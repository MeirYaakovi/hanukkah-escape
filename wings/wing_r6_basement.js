addWing('r6_basement', function(C){
  /* ריצה 6: מרתף. שלושה משחקי חדר חדשים (מתחלפים אקראית עם הקיימים) וארבעה חפצים. */
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feats=C.feats||[];
  function F(s){C.feats.push('r6:basement:'+s);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  /* משחק חדש שמתחלף אקראית עם המשחק הקיים בחדר (C.r6force=true כופה את החדש) */
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false};last&&(last.dead=true);last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      if(old&&!C.r6force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    nf.isR6=true;C.roomGames[id]=nf;F('game-'+slug);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* מחסן חנוכה: ארגזים שמסתכמים בדיוק במשקל היעד */
  variant('b_storage','crates',function(box,g){
    head(box,'📦 ארגזי החנוכה','על המשאית אפשר להעמיס בדיוק את המשקל שבשלט. בחרו ארגזים כך שסכום המשקלים יהיה בדיוק היעד.');
    var vals=[],pick=[],i;for(i=0;i<6;i++)vals.push(2+Math.floor(Math.random()*11));
    pick=shuf([0,1,2,3,4,5]).slice(0,3);var target=0;pick.forEach(function(k){target+=vals[k];});
    var on={},btns=[];
    var info=el('div','text-align:center;font-size:16px;margin-bottom:8px;color:#bfe3ff',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,76px);gap:8px;justify-content:center;direction:ltr',null,box);
    function draw(){var s=0;vals.forEach(function(v,k){if(on[k])s+=v;btns[k].style.background=on[k]?'rgba(255,200,60,.45)':'rgba(255,255,255,.1)';});info.textContent='יעד: '+target+' ק״ג | נבחר: '+s;return s;}
    vals.forEach(function(v,k){var b=el('button',BTN+'height:62px;width:76px',null,grid);b.textContent='📦 '+v;btns.push(b);
      b.onclick=function(){if(g.dead)return;on[k]=!on[k];C.sfx('pick');if(draw()===target)setTimeout(function(){g.win('העמסתם בדיוק '+target+' ק״ג.');},250);};});
    draw();
    g.solve=function(){vals.forEach(function(v,k){if(on[k])btns[k].click();});pick.forEach(function(k){btns[k].click();});};
  });
  /* כספת: קוד ארבעה צבעים (מאסטרמיינד, ללא חזרות) */
  variant('b_vault','colorcode',function(box,g){
    head(box,'🔐 קוד הצבעים','בכספת ארבעה צבעים שונים בסדר סודי. נחשו; ✔ = צבע במקום הנכון, ◐ = צבע נכון במקום אחר.');
    var C4=['🔴','🟡','🔵','🟢','🟣'],sec=shuf([0,1,2,3,4]).slice(0,4),cur=[0,1,2,3],hist=[];
    var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin-bottom:8px',null,box),sl=[];
    var log=el('div','font-size:15px;text-align:center;line-height:1.7;direction:ltr;min-height:24px',null,box);
    function draw(){sl.forEach(function(b,i){b.textContent=C4[cur[i]];});}
    for(var i=0;i<4;i++)(function(i){var b=el('button',BTN+'width:56px;height:56px;font-size:26px',null,row);sl.push(b);b.onclick=function(){if(g.dead)return;cur[i]=(cur[i]+1)%5;C.sfx('pick');draw();};})(i);
    var go=el('button',BTN+'display:block;margin:8px auto;padding:6px 22px','נסו את הקוד',box);
    go.onclick=function(){if(g.dead)return;var ok=0,col=0;for(var i=0;i<4;i++){if(cur[i]===sec[i])ok++;else if(sec.indexOf(cur[i])>=0)col++;}
      hist.push(cur.map(function(c){return C4[c];}).join('')+'  '+'✔'.repeat(ok)+'◐'.repeat(col));log.textContent='';hist.slice(-6).forEach(function(h){el('div',null,h,log);});
      if(ok===4){C.sfx('ok');setTimeout(function(){g.win('הכספת נפתחה אחרי '+hist.length+' ניסיונות.');},300);}else C.sfx('bad');};
    draw();
    g.solve=function(){cur=sec.slice();draw();go.click();};
  });
  /* חדר הכביסה: מיון כביסה לפי צבע */
  variant('b_laundry','sorting',function(box,g){
    head(box,'🧺 מיון הכביסה','לכל פריט יש סל מתאים: לבנים, צבעוניים וכהים. מיינו שמונה פריטים ברצף; טעות מחזירה אתכם להתחלה.');
    var P=[['גרב לבן',0],['מפה לבנה',0],['כותונת לבנה',0],['מגבת לבנה',0],['חולצה אדומה',1],['גרב צהוב',1],['שמלה ורודה',1],['צעיף ירוק',1],['מכנסיים שחורים',2],['גרב כחול כהה',2],['מעיל שחור',2],['צעיף אפור כהה',2]];
    var q=shuf(P),n=0,ok=0;
    var it=el('div','text-align:center;font-size:22px;font-weight:bold;margin:8px 0;min-height:34px;color:#ffe9b0',null,box);
    var info=el('div','text-align:center;font-size:14px;margin-bottom:8px',null,box);
    var row=el('div','display:flex;gap:8px;justify-content:center',null,box),bt=[];
    function draw(){var c=q[n%q.length];it.textContent=c[0];info.textContent='רצף נכון: '+ok+' מתוך 8';}
    ['⚪ לבנים','🌈 צבעוניים','⚫ כהים'].forEach(function(l,k){var b=el('button',BTN+'font-size:15px;padding:6px 10px;min-width:92px',l,row);bt.push(b);
      b.onclick=function(){if(g.dead)return;var c=q[n%q.length];if(c[1]===k){ok++;C.sfx('pick');}else{ok=0;C.sfx('bad');}n++;draw();if(ok>=8)setTimeout(function(){g.win('כל הכביסה מוינה כמו שצריך.');},250);};});
    draw();
    g.solve=function(){var guard=0;while(ok<8&&guard++<60){bt[q[n%q.length][1]].click();}};
  });

  /* ===== חפצים ===== */
  /* מסדרון: מנורת נפט תלויה מתנדנדת */
  try{var h1=gp(-6.2,0,19.75,0),lp=new T.Group();lp.position.set(0,3.15,0);h1.add(lp);
    ad(lp,gC,sm(0x3a3a3e,.5,.6),.01,.4,.01,0,-.2,0);
    ad(lp,gC,sm(0x2e2e32,.5,.6),.1,.04,.1,0,-.42,0);ad(lp,gC,sm(0xffe9a0,.4,0,0x806020),.07,.1,.07,0,-.5,0);ad(lp,gC,sm(0x2e2e32,.5,.6),.09,.03,.09,0,-.6,0);
    var fl=ad(lp,gS,new T.MeshBasicMaterial({color:0xffc040}),.03,.05,.03,0,-.5,0);
    anims.push(function(t){lp.rotation.z=Math.sin(t*.8)*.05;fl.scale.y=.05+Math.sin(t*14)*.008;});
    item('r6hanglamp',-6.2,2.6,19.75,.6,['מנורת נפט תלויה 🏮 מתנדנדת לאט. הצללים בקיר רוקדים איתה.','הלהבה מהבהבת. מישהו מילא אותה בשמן זית כשר לחנוכה.','על המנורה חרוט: "גם בחושך יש מי שמדליק".'],function(){blip(500,700,.1);});
    F('hanglamp');}catch(e){}
  /* יקב: חבית עם ברז מטפטף */
  try{var h2=gp(-11.0,0,29.2,PI);
    ad(h2,gC,sm(0x7a4a22,.85),.4,.5,.4,0,.5,0);ad(h2,gC,sm(0x7a4a22,.85),.34,.1,.34,0,.05,0);
    [.25,.75].forEach(function(y){ad(h2,gC,sm(0x2e2e32,.5,.6),.415,.03,.415,0,y,0);});
    ad(h2,gC,sm(0xb89030,.4,.7),.03,.08,.03,0,.45,.42).rotation.x=PI/2;ad(h2,gB,sm(0xb89030,.4,.7),.03,.05,.03,0,.4,.5);
    var dr=ad(h2,gS,new T.MeshBasicMaterial({color:0x8a1530}),.02,.03,.02,0,.35,.5);
    anims.push(function(t){var p=(t*.9)%1;dr.position.y=.37-p*p*.3;dr.visible=p<.9;});
    item('r6barrel',-11.0,.5,28.9,.6,['חבית יין עם ברז מטפטף 🍷. טיפה, טיפה, ועוד טיפה.','מישהו שם דלי מתחת לברז. חכם.','ריח של ענבים ישנים. כאן מישהו חיכה יפה לחג.'],function(){blip(250,160,.12);});
    F('barrel');}catch(e){}
  /* דוודים: צינור שמפריח אדים */
  try{var h3=gp(4.55,0,24.0,-PI/2),pf=[];
    ad(h3,gC,sm(0x4a4a50,.5,.6),.07,.9,.07,0,.9,0);ad(h3,gB,sm(0x4a4a50,.5,.6),.1,.1,.1,0,1.3,0);
    var vm=new T.MeshBasicMaterial({color:0xe8eef4,transparent:true,opacity:.4,depthWrite:false});
    for(var k=0;k<4;k++){var p=ad(h3,gS,vm,.08,.08,.08,0,1.4,.1);p.userData.p=k/4;pf.push(p);}
    var burst=0;
    anims.push(function(t){burst=Math.max(0,burst-.01);for(var i=0;i<4;i++){var u=(t*(.4+burst)+pf[i].userData.p)%1;pf[i].position.set(0,1.35+u*.8,.1+u*.15);pf[i].scale.setScalar(.06+u*.14);}vm.opacity=.42*(1-.3);});
    item('r6steam',4.2,1.3,24.0,.6,['צינור פולט אדים 💨. חם כמו סופגנייה טרייה.','פססס! עוד סיבוב אדים. הדוד עובד קשה לפני החג.','מישהו תלה על הצינור שלט: "אל תיגעו, זה באמת חם".'],function(){burst=1.2;blip(1100,700,.2);});
    F('steam');}catch(e){}
  /* כביסה: מכונת כביסה ישנה עם תוף מסתובב */
  try{var h4=gp(-13.2,0,33.0,PI/2);
    ad(h4,gB,sm(0xd8d8d0,.6),.7,.9,.62,0,.45,0);ad(h4,gB,sm(0xb8b8b0,.6),.7,.08,.62,0,.92,0);
    ad(h4,gC,sm(0x303038,.4,.5),.2,.04,.2,0,.5,.32).rotation.x=PI/2;
    var dm=new T.Group();dm.position.set(0,.5,.33);h4.add(dm);ad(dm,gC,sm(0x4a7ab0,.4,0,0x102030),.15,.02,.15,0,0,0).rotation.x=PI/2;
    ad(dm,gB,sm(0xf0e0b0,.9),.05,.05,.02,.05,.03,.02);ad(dm,gB,sm(0xc03030,.9),.05,.05,.02,-.06,-.04,.02);
    ad(h4,gS,sm(0xc03030,.5,0,0x401010),.025,.025,.02,-.25,.84,.32);
    var ws=0;anims.push(function(t){ws=Math.max(0,ws-.006);dm.rotation.z=-t*(.6+ws*8);});
    item('r6washer',-13.0,.6,33.0,.7,['מכונת כביסה עתיקה 🫧. התוף מסתובב לאט, כנראה מתרגל לחג.','המכונה רועשת: "קוּוּוּ-קוּוּוּ". היא שרה שירי חנוכה.','בפנים כביסה אחת שנשכחה מאז החג הקודם.'],function(){ws=1.5;blip(180,260,.2);});
    F('washer');}catch(e){}
});
