/* wing_r43_ground: קומת הקרקע, ריצה 39. שני משחקי חדר חדשים (50/50 מול הקיים, CASTLE.r43force כופה):
   "מילוי צמיגים" (garage) ו"טבעות הזרקורים" (studio) + 4 אביזרים (tower, archive, pool_r, exit_b). בלי אורות, גאומטריות משותפות, אנימציות רק כשקרוב. */
addWing('r43_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r43_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r43=1;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r43_'+key]=room;C.feats.push('r43:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r43force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR43=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r43games=C.r43games||{};C.r43games[id]=f;reg('game_'+key,id);
}




/* ===== משחק 1: ברזי המים (pool_b). שלושה מחוונים 0-9, שלושה מדי סכום זוגות ===== */
try{variant('pool_b','taps',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🚰 ברזי המים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','שלושה ברזים, כל אחד פתוח בין 0 ל-9. שלושה מדי לחץ מראים סכום של זוג ברזים. כוונו את המחוונים עד שכל מד מראה בדיוק את היעד.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var tv=[rnd(10),rnd(10),rnd(10)],cv=[0,0,0],names=['א','ב','ג'],sl=[],gs=[],i;
  var pairs=[[0,1],[1,2],[0,2]],tg=pairs.map(function(p){return tv[p[0]]+tv[p[1]];});
  do{cv=[rnd(10),rnd(10),rnd(10)];}while(cv.every(function(v,q){return v===tv[q];}));
  var gw=el('div','display:flex;gap:6px;justify-content:center;margin-bottom:10px;direction:rtl',null,box);
  pairs.forEach(function(p,q){gs.push(el('div','flex:1;max-width:100px;border-radius:10px;padding:6px 2px;text-align:center;font-size:14px;line-height:1.4;background:rgba(255,255,255,.1)',null,gw));});
  for(i=0;i<3;i++)(function(i){var row=el('div','display:flex;align-items:center;gap:8px;max-width:320px;margin:4px auto;direction:ltr',null,box);
    var s=el('input','flex:1;min-width:0;height:48px;margin:0',null,row);s.type='range';s.min=0;s.max=9;s.step=1;s.value=cv[i];s.setAttribute('aria-label','ברז '+names[i]);
    var lb=el('div','width:56px;font-size:16px;font-weight:bold;text-align:center;direction:rtl',null,row);lb.setAttribute('data-l',names[i]);sl.push(s);s._lb=lb;
    s.oninput=function(){if(g.won||g.dead)return;cv[i]=+s.value;tone(260+cv[i]*40,300+cv[i]*40,.06,'sine',.03);paint();};})(i);
  function paint(){var ok=true;pairs.forEach(function(p,q){var cur=cv[p[0]]+cv[p[1]];gs[q].textContent=names[p[0]]+'+'+names[p[1]]+': '+cur+' / '+tg[q];var m=cur===tg[q];if(!m)ok=false;gs[q].style.background=m?'rgba(80,200,110,.5)':'rgba(255,255,255,.1)';});
    for(var q2=0;q2<3;q2++)sl[q2]._lb.textContent=names[q2]+' = '+cv[q2];
    if(ok&&!g.won){st.textContent='🎉 הלחץ מאוזן';sfx('ok');g.later(function(){g.win('איזנתם את ברזי הבריכה הכחולה.');},400);}else if(!ok)st.textContent='';}
  paint();
  g.solve=function(){for(var q=0;q<3;q++){sl[q].value=tv[q];sl[q].oninput();}};
});}catch(e){ERR('taps',e);}

/* ===== משחק 2: גימטריה בארכיון (archive). שלוש סבבים, בוחרים אותיות שסכום ערכן הוא היעד ===== */
try{variant('archive','gematria',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','📜 גימטריה בארכיון',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','לכל אות בעברית יש ערך מספרי. בחרו אותיות שסכום ערכן שווה בדיוק למספר שבכותרת. שלושה סבבים.',box);
  var L=['א','ב','ג','ד','ה','ו','ז','ח','ט','י','כ','ל'],V=[1,2,3,4,5,6,7,8,9,10,20,30];
  var tg=el('div','text-align:center;font-size:22px;font-weight:bold;color:#fff;margin:2px 0',null,box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;max-width:300px;margin:0 auto;direction:rtl',null,box),bs=[],sel=[],round=0,target=0,pick=[],i;
  function sum(){return sel.reduce(function(a,k){return a+V[k];},0);}
  function newRound(){sel=[];pick=[];while(pick.length<3){var k=rnd(12);if(pick.indexOf(k)<0)pick.push(k);}target=pick.reduce(function(a,k){return a+V[k];},0);paint();}
  function paint(){tg.textContent='יעד: '+target+'   (סבב '+(round+1)+'/3)';st.textContent='סכום נוכחי: '+sum();
    for(var q=0;q<12;q++){var on=sel.indexOf(q)>=0;bs[q].style.background=on?(sum()>target?'rgba(220,70,60,.5)':'rgba(255,200,70,.45)'):'rgba(255,255,255,.1)';}}
  for(i=0;i<12;i++)(function(k){var b=el('button',BTN+'height:56px;font-size:20px;font-weight:bold;line-height:1.1',null,grid);b.innerHTML=L[k]+'<br><span style="font-size:12px;opacity:.75">'+V[k]+'</span>';bs.push(b);b.setAttribute('aria-label',L[k]+' '+V[k]);
    b.onclick=function(){if(g.won||g.dead)return;var p=sel.indexOf(k);if(p>=0)sel.splice(p,1);else sel.push(k);tone(400+V[k]*8,420+V[k]*8,.07,'triangle',.04);
      if(sum()===target){round++;sfx('ok');if(round>=3){paint();st.textContent='🎉 כל הסבבים נפתרו';g.later(function(){g.win('פיענחתם את הגימטריה של הארכיון.');},400);}else{newRound();st.textContent='✔ סבב הבא';}}else paint();};})(i);
  var rs=el('button',BTN+'display:block;margin:8px auto 0;padding:0 18px;font-size:15px','נקה',box);
  rs.onclick=function(){if(g.won||g.dead)return;sel=[];paint();};
  newRound();
  g.solve=function(){var r;for(r=0;r<3&&!g.won;r++){sel=[];paint();pick.slice().forEach(function(k){if(!g.won)bs[k].onclick();});}};
});}catch(e){ERR('gematria',e);}

/* 1. אולם: שלושה פנסי נייר צבעוניים תלויים מהתקרה, מתנדנדים, לחיצה מנדנדת */
try{var MX=2.0,MZ=-2.3,mg=grp(MX,0,MZ,0),mb=0,ml=[],mcol=[0xe0463a,0xf2b630,0x3a8ae0],mh=[.55,.8,.4],mpos=[[0,0],[.22,.1],[-.2,.15]];
  cy(mg,.2,.015,M(0x4a2e18,.7),.02,3.17,.1);
  mcol.forEach(function(c,i){var pv=new T.Group();pv.position.set(mpos[i][0],3.15,mpos[i][1]);mg.add(pv);pv.userData.ph=i*1.7;
    cy(pv,.004,mh[i],M(0x222222,.8),0,-mh[i]/2,0);sp(pv,.13,.1,.13,new T.MeshBasicMaterial({color:c}),0,-mh[i]-.1,0);cy(pv,.04,.02,M(0xd4a017,.4,.6),0,-mh[i]-.21,0);ml.push(pv);});
  A.push(function(t){if(!near(MX,MZ,7))return;mb=Math.max(0,mb-.01);for(var i=0;i<3;i++){var o=ml[i],ph=o.userData.ph;o.rotation.z=Math.sin(t*1.1+ph)*(.05+mb*.25);o.rotation.x=Math.cos(t*.9+ph)*(.04+mb*.2);}});
  hit('h43_lanterns',MX,2.5,MZ,.9,function(){mb=1;sfx('pick');tone(600,900,.3,'sine',.03);C.toast(['🏮 שלושה פנסי נייר תלויים מהתקרה. הם מתנדנדים גם בלי רוח, כנראה מהמתח באולם.','🏮 הפנסים התנדנדו. הצבעים יפים, אבל הם לא מסמנים שום קוד.'][rnd(2)]);});
  reg('hall_lanterns','hall');}catch(e){ERR('lanterns',e);}

/* 2. אולפן: טלוויזיה קטנה על הקיר הצפוני עם רעש סטטי, לחיצה מציגה פסי צבע */
try{var VX=-1.0,VZ=4.72,vg=grp(VX,0,VZ,0),vcv=document.createElement('canvas'),vt=0,vbars=0,vc;
  vcv.width=16;vcv.height=12;vc=vcv.getContext('2d');var vtx=new T.CanvasTexture(vcv);vtx.magFilter=T.NearestFilter;vtx.minFilter=T.NearestFilter;
  bx(vg,.62,.44,.1,M(0x1a1a1e,.5,.3),0,2.0,.05);
  var vscr=new T.Mesh(new T.PlaneGeometry(.52,.34),new T.MeshBasicMaterial({map:vtx}));vscr.position.set(0,2.0,.101);vg.add(vscr);
  function vdraw(){var x,y;if(vbars>0){var cl=['#fff','#ff0','#0ff','#0f0','#f0f','#f00','#00f','#000'];for(x=0;x<8;x++){vc.fillStyle=cl[x];vc.fillRect(x*2,0,2,12);}}else{for(y=0;y<12;y++)for(x=0;x<16;x++){var v=60+rnd(150);vc.fillStyle='rgb('+v+','+v+','+v+')';vc.fillRect(x,y,1,1);}}vtx.needsUpdate=true;}
  vdraw();
  A.push(function(t){if(!near(VX,VZ,6))return;if(vbars>0)vbars-=.016;if(++vt%8===0)vdraw();});
  hit('h43_tv',VX,2.0,VZ,.5,function(){vbars=2.5;vdraw();sfx('pick');tone(1000,1000,.4,'square',.025);C.toast(['📺 טלוויזיה קטנה באולפן. על המסך רק שלג, והפעם גם פסי צבע של בדיקה.','📺 אין אות. בעיקר כי אף אחד לא שידר כלום מאז ההפקה האחרונה.'][rnd(2)]);});
  reg('studio_tv','studio');}catch(e){ERR('tv',e);}

/* 3. מוסך: מנורת עבודה על זרוע בקיר המערבי, מתנדנדת, לחיצה מנדנדת חזק */
try{var PX=4.72,PZ=6.6,pg=grp(PX,0,PZ,PI/2),pn=new T.Group(),pj=0;
  bx(pg,.08,.12,.2,M(0x333338,.5,.5),0,2.4,.04);cy(pg,.012,.3,M(0x333338,.5,.5),0,2.42,.2).rotation.x=PI/2;
  pn.position.set(0,2.4,.34);pg.add(pn);cy(pn,.006,.3,M(0x111111,.8),0,-.15,0);
  sp(pn,.1,.07,.1,M(0x2e7d4a,.5,.4),0,-.32,0);sp(pn,.04,.04,.04,new T.MeshBasicMaterial({color:0xfff2b0}),0,-.37,0);
  A.push(function(t){if(!near(PX,PZ,7))return;pj=Math.max(0,pj-.008);pn.rotation.x=Math.sin(t*1.7)*(.05+pj*.4);});
  hit('h43_droplight',PX+.3,2.0,PZ,.6,function(){pj=1;sfx('pick');tone(200,150,.3,'triangle',.05);C.toast(['💡 מנורת עבודה תלויה על זרוע בקיר המוסך. היא מתנדנדת, והצללים מסביב מתנדנדים איתה.','💡 הנדנדתם את המנורה. המכונאי אמר שזה הדבר היחיד שלא צריך לתקן כאן.'][rnd(2)]);});
  reg('garage_droplight','garage');}catch(e){ERR('droplight',e);}

/* 4. מבוא המגדל: כדור בדולח זוהר על עמוד, פועם */
try{var QX=-1.6,QZ=-11.5,qg=grp(QX,0,QZ,0),qb=0,qin;
  cy(qg,.16,.08,M(0x4a2e18,.7),0,.04,0);cy(qg,.07,.8,M(0x5a3a1e,.6),0,.48,0);cy(qg,.17,.05,M(0xd4a017,.35,.8),0,.9,0);
  sp(qg,.18,.18,.18,new T.MeshStandardMaterial({color:0x9ad0ff,transparent:true,opacity:.35,roughness:.1}),0,1.1,0);
  qin=sp(qg,.07,.07,.07,new T.MeshBasicMaterial({color:0xb5e1ff,transparent:true,opacity:.8}),0,1.1,0);
  A.push(function(t){if(!near(QX,QZ,7))return;qb=Math.max(0,qb-.012);var s=1+Math.sin(t*2)*.2+qb*.8;qin.scale.set(.07*s,.07*s,.07*s);});
  hit('h43_crystal',QX,1.1,QZ,.6,function(){qb=1;sfx('pick');tone(700,1100,.5,'sine',.04);C.toast(['🔮 כדור בדולח על עמוד. בפנים רואים אור מהבהב, ובעיקר את ההשתקפות שלכם.','🔮 הכדור אומר: "תחפשו ברמזים". גם זה רמז, אבל לא מהסוג שעוזר.'][rnd(2)]);});
  reg('tower_crystal','tower');}catch(e){ERR('crystal',e);}
if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
