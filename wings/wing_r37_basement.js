addWing('r37_basement',function(C){
  /* ריצה 34: מרתף. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים; CASTLE.r37force=true כופה) ושלושה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r37_basement '+k,e);}catch(x){}}
  function F(k,room){C.feat['basement_r37_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r37:basement:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r37=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);if(b)tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!old.isR14&&!C.r37force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];(C.r37games=C.r37games||{})[id]=nf;if(c!==nf){old=c&&!c.isR14?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר הדוודים: "מאזני הברזים" - שלושה ברזים, נתונים סכומי זוגות */
  try{variant('b_boiler','sumvalves',function(box,g){
    head(box,'🔧 מאזני הברזים','לכל ברז יש מספר סודי בין 1 ל-9. הסכומים של כל זוג ברזים כתובים למטה. כוונו את הברזים לערכים הנכונים.');
    var h=[1+Math.floor(Math.random()*9),1+Math.floor(Math.random()*9),1+Math.floor(Math.random()*9)],v=[5,5,5],vs=[],i;
    var pr=[[0,1],[1,2],[0,2]],nm=['א','ב','ג'];
    var inf=el('div','text-align:center;font-size:20px;color:#ffd9a0;margin:6px 0;line-height:1.6;direction:rtl',null,box);
    pr.forEach(function(p){el('div','',nm[p[0]]+' + '+nm[p[1]]+' = '+(h[p[0]]+h[p[1]]),inf);});
    var row=el('div','display:flex;justify-content:center;gap:14px;margin:8px 0;direction:rtl',null,box);
    function upd(){for(var k=0;k<3;k++)vs[k].textContent=String(v[k]);}
    function chk(){if(v[0]===h[0]&&v[1]===h[1]&&v[2]===h[2])g.later(function(){g.win('כל הברזים מכוונים. הקיטור זורם.');},300);}
    function bump(k,d){if(g.dead)return;v[k]=Math.max(1,Math.min(9,v[k]+d));C.sfx('pick');blip(240+v[k]*40,0,.07);upd();chk();}
    for(i=0;i<3;i++)(function(k){var col=el('div','display:flex;flex-direction:column;align-items:center;gap:6px',null,row);
      el('div','font-size:16px;opacity:.8',nm[k],col);
      var up=el('button',BTN+'width:56px','▲',col);vs[k]=el('div','font-size:30px;min-width:56px;text-align:center;direction:ltr','5',col);var dn=el('button',BTN+'width:56px','▼',col);
      up.onclick=function(){bump(k,1);};dn.onclick=function(){bump(k,-1);};})(i);
    upd();
    g.solve=function(){var k;for(k=0;k<3;k++)while(v[k]<h[k])bump(k,1);for(k=0;k<3;k++)while(v[k]>h[k])bump(k,-1);};
  });}catch(e){ERR('sumvalves',e);}
  /* המעבר הסודי: "אריחי הפמוטות" - חידת הזזה 3x3 */
  try{variant('b_secret','slide8',function(box,g){
    head(box,'🕯️ אריחי הפמוטות','סדרו את האריחים לפי המספרים 1 עד 8, והמשבצת הריקה בפינה הימנית התחתונה. לחצו על אריח שליד המשבצת הריקה.');
    var b=[1,2,3,4,5,6,7,8,0],hist=[],btn=[],z=8,last=-1,k,i;
    for(k=0;k<60;k++){var r=Math.floor(z/3),c=z%3,nb=[];if(r>0)nb.push(z-3);if(r<2)nb.push(z+3);if(c>0)nb.push(z-1);if(c<2)nb.push(z+1);
      nb=nb.filter(function(n){return n!==last;});var n=nb[Math.floor(Math.random()*nb.length)];b[z]=b[n];b[n]=0;hist.push(z);last=z;z=n;}
    var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;margin:10px 0;direction:ltr',null,box);
    function draw(){for(var q=0;q<9;q++){btn[q].textContent=b[q]?String(b[q]):'';btn[q].style.visibility=b[q]?'visible':'hidden';}}
    function ok(){for(var q=0;q<8;q++)if(b[q]!==q+1)return false;return true;}
    function tap(p){if(g.dead||!b[p])return false;var r=Math.floor(p/3),c=p%3,zr=Math.floor(z/3),zc=z%3;
      if(Math.abs(r-zr)+Math.abs(c-zc)!==1)return false;b[z]=b[p];b[p]=0;hist.push(z);z=p;C.sfx('pick');blip(260+p*30,0,.06);draw();
      if(ok())g.later(function(){g.win('כל האריחים במקומם. המעבר נפתח.');},300);return true;}
    for(i=0;i<9;i++)(function(p){btn.push(el('button',BTN+'width:64px;height:64px;font-size:26px',null,grid));btn[p].onclick=function(){tap(p);};})(i);
    if(ok()){tap(7);}
    draw();
    g.solve=function(){var h=hist.slice();for(var q=h.length-1;q>=0&&!ok();q--)tap(h[q]);};
  });}catch(e){ERR('slide8',e);}

  /* ===== חפצים ===== */
  /* מסדרון הקטקומבות: זוג עיניים נוצצות בסדק בקיר */
  try{var a1=gp(8.0,0,21.2,PI),ey=[];
    ad(a1,gB,sm(0x07070a,1),.5,.3,.03,0,.45,.0);
    ey.push(ad(a1,gS,sm(0xffd040,.4,0,0xcc9a10),.035,.02,.01,-.08,.47,.02));ey.push(ad(a1,gS,sm(0xffd040,.4,0,0xcc9a10),.035,.02,.01,.08,.47,.02));
    anims.push(function(t){if(!inRoom('basement_hall'))return;var s=((t*.35)%4)<.15?.1:1;ey[0].scale.y=ey[1].scale.y=.02*s;});
    item('b37_eyes',8.0,.45,20.8,.6,['זוג עיניים צהובות 👀 בוהות מתוך סדק בקיר.','העיניים ממצמצות. כנראה עכברוש. כנראה.','הן נעלמו לרגע ושבו. כדאי להמשיך ללכת.']);
    F('obj_eyes','basement_hall');}catch(e){ERR('eyes',e);}
  /* חדר הדוודים: צנצנת גחליליות זוהרת */
  try{var a2=gp(-2.35,0,29.5,0),jr,fl=[];
    ad(a2,gB,sm(0x5a3a22,.9),.4,.5,.4,0,.25,0);
    jr=ad(a2,gC,sm(0xbfe8ff,.2,0,0x203040),.1,.13,.1,0,.63,0);jr.material=jr.material.clone();jr.material.transparent=true;jr.material.opacity=.45;
    ad(a2,gC,sm(0x4a3a2a,.8),.08,.02,.08,0,.78,0);
    for(var i=0;i<3;i++)fl.push(ad(a2,gS,sm(0xe0ff60,.4,0,0x9acc20),.015,.015,.015,0,.6,0));
    anims.push(function(t){if(!inRoom('b_boiler'))return;for(var i=0;i<3;i++){var p=t*.8+i*2.1;fl[i].position.set(Math.sin(p)*.05,.6+Math.sin(p*1.3)*.05,Math.cos(p*.9)*.05);fl[i].scale.setScalar(.012+.008*(.5+.5*Math.sin(t*3+i*2)));}});
    item('b37_firefly',-2.35,.65,29.5,.6,['צנצנת עם גחליליות ✨. הן מאירות כמו פמוטות קטנים.','הגחליליות מהבהבות בקצב אחד. כמו נרות חנוכה.','מישהו הניח אותה כאן כדי להאיר את הדוד.']);
    F('obj_firefly','b_boiler');}catch(e){ERR('firefly',e);}
  /* כספת: מכתב חתום בשעווה על כן */
  try{var a3=gp(-2.9,0,30.8,0),sl;
    ad(a3,gC,sm(0x4a3a2a,.8),.2,.55,.2,0,.275,0);ad(a3,gC,sm(0x3a2a1c,.8),.3,.04,.3,0,.57,0);
    ad(a3,gB,sm(0xf1e6c8,.8),.28,.015,.2,0,.6,0).rotation.y=.3;
    sl=ad(a3,gS,sm(0xb01818,.5,0,0x500808),.04,.015,.04,0,.62,0);
    anims.push(function(t){if(!inRoom('b_vault'))return;sl.scale.x=sl.scale.z=.04+.006*Math.sin(t*2.4);});
    item('b37_letter',-2.9,.65,30.8,.6,['מכתב חתום בשעווה אדומה ✉️. החותם עם כוכב דוד.','החותמת עדיין חמימה. מישהו היה כאן ממש עכשיו.','אסור לפתוח. כתוב על המעטפה: "לחג, בסוד".']);
    F('obj_letter','b_vault');}catch(e){ERR('letter',e);}
  /* תיקון חפיפה: שעון המטוטלת במסדרון (b13) עמד בתוך החנית והמגן של האביר. מוזז לקיר הדרומי */
  try{var moved=0;scene.children.forEach(function(o){if(o.userData&&o.userData.r13&&Math.abs(o.position.x+2.85)<.01&&Math.abs(o.position.z-18.5)<.01&&Math.abs(o.position.y-FY)<.01){o.position.set(-8.0,FY,21.2);o.rotation.y=PI;moved++;}});
    (typeof itemHits!=='undefined'?itemHits:[]).forEach(function(h){if(h.userData.item==='b13_pendclock'){h.position.set(-8.0,h.position.y,20.8);moved++;}});
    F('fix_pendclock_knight','basement_hall');C.r37clockMoved=moved;}catch(e){ERR('fixclock',e);}
  }catch(e){console.error('r37_basement',e);}
});
