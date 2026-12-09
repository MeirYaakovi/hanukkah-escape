addWing('r7_basement',function(C){
  /* ריצה 7: מרתף. שני משחקי חדר חדשים (תמיד פעילים) וחמישה חפצים. */
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function F(k,room){C.feat['basement_r7_'+k]=room;}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r7=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  /* משחק חדר שתמיד נטען (הטעינה האחרונה מנצחת; r7 אחרי r6) */
  function game(id,fn){var last=null;
    var nf=function(box,done){var g={dead:false,won:false};last&&(last.dead=true);last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};fn(box,g);};
    nf.roomId=id;nf.isR7=true;nf.solveForTest=function(box){if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;
    /* wing_basement.js עוטף b_cellar/b_boiler/b_laundry אחרי load; מתקינים שוב אחריו כדי שהמשחק שלנו יהיה בשימוש */
    function re(){setTimeout(function(){C.roomGames[id]=nf;},60);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר הדוודים: מילוי המיכל בדיוק ליעד בעזרת שלוש פעולות */
  game('b_boiler',function(box,g){
    head(box,'🛢️ מיכל השמן','ממלאים את מיכל שמן החנוכה בדיוק עד הקו. שלוש מחבטות משנות את המפלס; כל לחיצה נספרת. הגיעו ליעד בדיוק.');
    var ops=[3+Math.floor(Math.random()*3),6+Math.floor(Math.random()*3),-(2+Math.floor(Math.random()*2))];
    var seq=[0,1,1,2,0,1],t=0;for(var i=0;i<seq.length;i++)t+=ops[seq[i]];
    var target=t,lvl=0,moves=0,btns=[];
    var info=el('div','text-align:center;font-size:17px;margin:6px 0;color:#bfe3ff',null,box);
    var bar=el('div','width:200px;height:22px;margin:4px auto 10px;border:2px solid #fff;border-radius:8px;overflow:hidden;direction:ltr;background:rgba(0,0,0,.3)',null,box);
    var fill=el('div','height:100%;width:0;background:#e0a020',null,bar);
    var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr',null,box);
    var rs=el('button',BTN+'display:block;margin:10px auto 0;font-size:14px;padding:4px 14px','התחל מחדש',box);
    function draw(){info.textContent='מפלס: '+lvl+' | יעד: '+target+' | מהלכים: '+moves;fill.style.width=Math.max(0,Math.min(100,lvl/(target*1.6)*100))+'%';}
    function act(k){if(g.dead)return;lvl+=ops[k];moves++;C.sfx('pick');draw();
      if(lvl===target)setTimeout(function(){g.win('המיכל התמלא בדיוק, '+moves+' מהלכים.');},250);}
    ops.forEach(function(o,k){var b=el('button',BTN+'width:76px;height:56px',(o>0?'+':'')+o,row);btns.push(b);b.onclick=function(){act(k);};});
    rs.onclick=function(){if(g.dead)return;lvl=0;moves=0;draw();};
    draw();
    g.solve=function(){lvl=0;moves=0;seq.forEach(function(k){btns[k].click();});};
  });
  /* יקב: סידור בקבוקים מהנמוך לגבוה בהחלפת שכנים */
  game('b_cellar',function(box,g){
    head(box,'🍾 מדף הבקבוקים','הבקבוקים התערבבו. לחצו על בקבוק כדי להחליף אותו עם השכן משמאלו, עד שהם מסודרים מהנמוך לגבוה (משמאל לימין).');
    var h=shuf([1,2,3,4,5,6]);while(h.every(function(v,i){return v===i+1;}))h=shuf([1,2,3,4,5,6]);
    var row=el('div','display:flex;gap:6px;justify-content:center;align-items:flex-end;direction:ltr;height:130px;margin:6px 0',null,box),bs=[];
    var sw=el('div','text-align:center;font-size:14px',null,box),n=0;
    function draw(){h.forEach(function(v,i){var b=bs[i];b.style.height=(30+v*16)+'px';b.textContent='🍾';b.style.fontSize=(14+v*3)+'px';});sw.textContent='החלפות: '+n;}
    function swap(i){if(g.dead||i<1)return;var t=h[i];h[i]=h[i-1];h[i-1]=t;n++;C.sfx('pick');draw();
      if(h.every(function(v,k){return v===k+1;}))setTimeout(function(){g.win('כל הבקבוקים עומדים בשורה אחרי '+n+' החלפות.');},250);}
    for(var i=0;i<6;i++)(function(i){var b=el('button',BTN+'width:46px;padding:0 0 2px;background:rgba(160,40,70,.35);align-self:flex-end',null,row);bs.push(b);b.onclick=function(){swap(i);};})(i);
    draw();
    g.solve=function(){var guard=0,ch=true;while(ch&&guard++<80){ch=false;for(var i=1;i<6;i++)if(h[i]<h[i-1]){bs[i].click();ch=true;}}};
  });

  /* ===== חפצים ===== */
  /* המעבר הסודי: עטלף תלוי שמנפנף בכנפיים */
  try{var a1=gp(8.5,0,35.8,PI),bat=new T.Group(),wl,wr;bat.position.set(0,2.9,0);a1.add(bat);
    var bm=sm(0x1c1822,.9);ad(bat,gS,bm,.08,.12,.07,0,0,0);ad(bat,gS,bm,.05,.05,.05,0,.13,.01);
    ad(bat,gB,sm(0xe8e0d0,.5),.01,.025,.01,-.025,.18,.04);ad(bat,gB,sm(0xe8e0d0,.5),.01,.025,.01,.025,.18,.04);
    wl=new T.Group();wr=new T.Group();bat.add(wl);bat.add(wr);ad(wl,gB,bm,.14,.01,.1,-.07,0,0);ad(wr,gB,bm,.14,.01,.1,.07,0,0);
    var flap=0;anims.push(function(t){if(!inRoom('b_secret'))return;flap=Math.max(0,flap-.02);var a=Math.sin(t*(2+flap*14))*(.15+flap*.7);wl.rotation.z=-a;wr.rotation.z=a;bat.rotation.z=Math.sin(t*.4)*.04;});
    item('b7_bat',8.5,2.8,35.7,.7,['עטלף ישן תלוי 🦇. הוא מתעורר רגע, מנפנף וחוזר לישון.','העטלף לא אוהב סופגניות. רק לילות חנוכה שקטים.','"שששש... הוא מנסה להירדם".'],function(){flap=1;blip(1200,1500,.08);});
    F('bat','b_secret');}catch(e){}
  /* הכספת: מאזניים מזהב מתנדנדים */
  try{var a2=gp(2.8,0,35.6,PI),beam=new T.Group();
    ad(a2,gC,sm(0x5a4020,.7),.12,.04,.12,0,.02,0);ad(a2,gC,sm(0xc09030,.35,.8),.025,.7,.025,0,.37,0);
    beam.position.set(0,.75,0);a2.add(beam);ad(beam,gB,sm(0xc09030,.35,.8),.5,.025,.03,0,0,0);
    var pans=[-1,1].map(function(s){var p=new T.Group();p.position.set(s*.25,-.2,0);beam.add(p);ad(p,gC,sm(0xe0b030,.3,.8,0x201400),.08,.015,.08,0,-.1,0);ad(p,gC,sm(0xc09030,.4,.8),.003,.2,.003,0,0,0);return p;});
    var sh=0;anims.push(function(t){if(!inRoom('b_vault'))return;sh=Math.max(0,sh-.008);var a=Math.sin(t*(.7+sh*3))*(.05+sh*.25);beam.rotation.z=a;pans[0].rotation.z=-a;pans[1].rotation.z=-a;});
    item('b7_scales',2.8,.9,35.6,.6,['מאזניים מזהב ⚖️. הצד אחד מכביד: כנראה סופגנייה.','המאזניים לא מתיישרים. יש בהם עקרון: צדק לא נחפז.','על הבסיס חרות: "במידה טובה".'],function(){sh=1.2;blip(660,880,.12);});
    F('scales','b_vault');}catch(e){}
  /* מסדרון: שלולית עם טיפות וטבעות מתפשטות, וצליל טיפה */
  try{var a3=gp(8.2,0,19.5,0),rings=[];
    ad(a3,gC,new T.MeshBasicMaterial({color:0x2a4a66,transparent:true,opacity:.6,depthWrite:false}),.45,.004,.3,0,.004,0);
    var rm=new T.MeshBasicMaterial({color:0x9ab8cc,transparent:true,opacity:.5,depthWrite:false});
    for(var q=0;q<2;q++){var r=ad(a3,gC,rm,.1,.003,.1,0,.009,0);r.userData.p=q*.5;rings.push(r);}
    var dp=ad(a3,gS,sm(0x7aa0c0,.2),.015,.025,.015,0,3,0),last=0;
    anims.push(function(t){if(!inRoom('basement_hall'))return;for(var i=0;i<2;i++){var u=(t*.45+rings[i].userData.p)%1;rings[i].scale.set(.06+u*.4,.003,.04+u*.26);}
      var c=(t*.45)%1,k=Math.floor(t*.45);dp.position.y=c<.12?3-c/.12*2.99:-1;if(k!==last){last=k;if(Math.random()<.5)blip(1800,1300,.05);}});
    item('b7_puddle',8.2,.1,19.5,.6,['שלולית מתחת לצינור 💧. טיפ... טיפ... כל טיפה מפיקה טבעת.','מישהו הניח שם דלי, אבל הטיפות פספסו אותו.','הצלילים בקטקומבות מהדהדים: טיפ, טיפ, טיפ.'],function(){blip(1500,900,.1);});
    F('puddle','basement_hall');}catch(e){}
  /* מחסן: סביבון ענק מסתובב על ארגז */
  try{var a4=gp(12.9,0,24.9,0),dd=new T.Group();
    ad(a4,gB,sm(0x8a5a2a,.9),.5,.4,.5,0,.2,0);ad(a4,gB,sm(0x6a4220,.9),.52,.03,.52,0,.42,0);
    dd.position.set(0,.6,0);a4.add(dd);ad(dd,gB,sm(0x3a6ab8,.5),.2,.2,.2,0,.12,0);ad(dd,gC,sm(0x3a6ab8,.5),.03,.14,.03,0,.29,0);
    ad(dd,gC,sm(0xe0e0e8,.4,.3),.05,.12,.05,0,-.05,0);
    var sp=0;anims.push(function(t){if(!inRoom('b_storage'))return;sp=Math.max(0,sp-.01);dd.rotation.y=t*(1.2+sp*14);dd.position.y=.6+Math.sin(t*2)*.01;});
    item('b7_dreidel',12.9,.8,24.9,.6,['סביבון ענק על ארגז 🪀. נ, ג, ה, פ... אף אחד לא זוכר מה יצא.','הסביבון מסתובב וסביבו הצללים. "נס גדול היה פה".','בארגז שמתחתיו: עוד שישה סביבונים בגדלים קטנים.'],function(){sp=1.3;blip(600,900,.1);});
    F('dreidel','b_storage');}catch(e){}
  /* כביסה: דלי ומטאטא נשען בפינה */
  try{var a5=gp(-7.7,0,33.2,PI/4),bk=new T.Group();
    ad(a5,gC,sm(0x6a7a8a,.5,.5),.17,.3,.17,0,.15,0);ad(a5,gC,sm(0x3a6a9a,.6),.15,.02,.15,0,.3,0);
    ad(a5,gC,sm(0x8a6a3a,.9),.012,.85,.012,.1,.6,.05).rotation.z=.12;
    var hd=ad(a5,gB,sm(0xc0a050,.95),.14,.03,.05,.015,.18,.05);
    bk.position.set(0,.31,0);a5.add(bk);var sd=ad(bk,gS,new T.MeshBasicMaterial({color:0xeaf6ff,transparent:true,opacity:.7}),.06,.02,.06,0,0,0);
    anims.push(function(t){if(!inRoom('b_laundry'))return;sd.scale.set(.06+Math.sin(t*.7)*.008,.02,.06);sd.position.x=Math.sin(t*.5)*.02;});
    item('b7_mop',-7.7,.5,33.2,.6,['דלי ומטאטא נשען בפינה 🧹. מישהו ניקה, ואז הלך לאכול סופגנייה.','מים עם סבון. בועות קטנות מרחפות מעליהם.','על הדלי כתוב: "לא משאילים".'],function(){blip(300,420,.12);});
    F('mop','b_laundry');}catch(e){}
});
