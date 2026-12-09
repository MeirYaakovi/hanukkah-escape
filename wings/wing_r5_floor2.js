/* wing_r5_floor2: ריצה 5 - קומה שנייה */
addWing('r5_floor2', function(C){
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.feats=C.feats||[];
  function F(s){C.feats.push('r5:floor2:'+s);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
  var BTN='overflow:hidden;padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:26px;cursor:pointer;touch-action:manipulation;';

  /* 1. גלריית האבות: משחק "מי נעלם מהקיר?" (זיכרון חזותי, 3 סיבובים) */
  try{(function(){
    var f=function(box,done){
      var g={won:false};f._g=g;
      box.textContent='';box.style.direction='rtl';
      el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🖼️ מי נעלם מהקיר?',box);
      el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','הציורים בגלריה מתחלפים. זכרו את שש הדמויות, ואחרי שהן נעלמות לרגע, סמנו מי חסר. שלושה סיבובים ברצף.',box);
      var P=['👴','👵','🧔','👩‍🦰','👨‍🦳','🧑‍🎓','🧙','👸','🤴','🧑‍🌾'];
      var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
      var grid=el('div','display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;direction:ltr;max-width:300px;margin:0 auto',null,box);
      var round=0,miss=-1,cells=[],set=[],busy=false,tm=null;
      function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
      function start(){
        if(g.won)return;busy=true;set=shuf(P).slice(0,6);miss=Math.floor(Math.random()*6);grid.textContent='';cells=[];
        info.textContent='סיבוב '+(round+1)+' מתוך 3: זכרו!';
        set.forEach(function(p,i){var b=el('button',BTN+'height:62px',p,grid);cells.push(b);b.onclick=function(){pick(i);};});
        tm=setTimeout(function(){
          info.textContent='מי נעלם? הקישו על המסגרת הריקה.';
          cells[miss].textContent='';cells[miss].style.background='rgba(0,0,0,.35)';
          // ערבוב קל כדי שלא יזכרו לפי מקום
          busy=false;
        },2600-round*350);
      }
      function pick(i){
        if(busy||g.won)return;
        if(i!==miss){sfx('bad');info.textContent='לא נכון: מתחילים סיבוב חדש.';busy=true;round=0;tm=setTimeout(start,900);return;}
        cells[miss].textContent=set[miss];sfx('ok');round++;busy=true;
        if(round>=3){var fin=function(){if(!g.won){g.won=true;done('זכרתם את כל הפנים בגלריה: תשומת לב לפרטים היא מפתח לחידות.');}};if(g.fast)fin();else tm=setTimeout(fin,500);}
        else{info.textContent='נכון! הסיבוב הבא קשה יותר.';tm=setTimeout(start,900);}
      }
      g.solve=function(){g.fast=true;clearTimeout(tm);round=2;busy=false;start();clearTimeout(tm);busy=false;pick(miss);};
      start();
    };
    f.roomId='f2_hall';f.solveForTest=function(box){var g=f._g;if(g&&g.solve)g.solve(box);};
    C.roomGames.f2_hall=f;F('game:f2_hall');
  })();}catch(e){try{console.error('r5_floor2 game',e);}catch(_){}}

  /* ===== עצמים חדשים (בתוך atY, בלי הצללה, אנימציה זולה) ===== */
  var anims=[];
  function grp(x,z,ry,fn){var g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry||0;fn(g);g.traverse(function(o){if(o.isMesh){o.castShadow=false;o.receiveShadow=false;}});C.scene.add(g);return g;}
  function bm(hex){return new T.MeshBasicMaterial({color:hex});}
  function msgs(slug,item,x,y,z,r,list,snd,extra){
    C.mkHit(item,x,y,z,r);var n=0;
    C.items[item]=function(){C.sfx(snd||'pick');if(extra)extra();C.toast(list[n++%list.length]);};F(slug);}
  try{C.atY(Y0,function(){
    var BR=0xb8923a,WD=0x6a4524;
    /* 2. חדר השינה: קופסת נגינה עם בלרינה מסתובבת */
    var bal=null;
    grp(-10.6,-17.2,.3,function(g){
      C.lm(g,.3,.12,.2,0x7a3a2a,0,.78,0);C.lm(g,.32,.02,.22,BR,0,.85,0);
      bal=new T.Group();bal.position.set(0,.9,0);C.ell(bal,.02,.04,.02,0xf0c8a0,0,.1,0);C.cone(bal,.05,.08,0xf4a0c0,0,.04,0);C.lm(bal,.012,.04,.012,0xf0c8a0,0,.02,0);g.add(bal);
    });
    var bsp=0;
    anims.push(function(t){if(bal){bsp=Math.max(bsp-.01,0);bal.rotation.y=t*.8+bsp*t*6;}});
    msgs('master:musicbox','f2musicbox',-10.6,1.0,-17.2,.35,['🎶 קופסת נגינה עם בלרינה זעירה. היא מסתובבת על קצות האצבעות.','הקופסה ניגנה את "מעוז צור" פעם אחת, ומאז היא נעלבת מכל מי שמבקש שוב.','סבתא אמרה: "כל מי שמסתובב כל כך הרבה, בטח יודע לאן הוא הולך".'],'ok',function(){bsp=1.5;});
    /* 3. חדר האמבטיה: בועות סבון עולות מדלי */
    var bub=[];
    grp(-4.5,-22.7,0,function(g){
      C.lc(g,.14,.11,.24,0x8a9aa8,0,.12,0);
      for(var i=0;i<4;i++){var b=new T.Mesh(new T.SphereGeometry(.05,6,5),new T.MeshBasicMaterial({color:0xdff4ff,transparent:true,opacity:.6}));b.userData.p=i/4;g.add(b);bub.push(b);}
    });
    anims.push(function(t){for(var i=0;i<bub.length;i++){var p=(t*.25+bub[i].userData.p)%1;bub[i].position.set(Math.sin(p*9+i)*.08,.3+p*.9,Math.cos(p*7+i)*.06);bub[i].scale.setScalar(.6+p*.8);}});
    msgs('bath:bucket','f2bubbles',-4.5,.6,-22.7,.4,['🫧 דלי עם מי סבון. הבועות עולות ומתפוצצות לפני שמספיקים לספור אותן.','בועה אחת התפוצצה בדיוק על האף שלכם. כמעט מושלם.','ניחוש: בכל בועה יש שיקוף של כל החדר, אפילו של הברווזון.'],'ok');
    /* 4. סדנת התפירה: גלגל טוויה מסתובב */
    var wh=null,whs=0;
    grp(-4.6,-29.2,-.6,function(g){
      C.lm(g,.4,.04,.18,WD,0,.04,0);C.lm(g,.03,.5,.03,WD,-.12,.3,0);C.lm(g,.03,.5,.03,WD,.12,.3,0);
      wh=new T.Group();wh.position.set(0,.55,.1);var rim=new T.Mesh(new T.TorusGeometry(.2,.012,5,14),new T.MeshBasicMaterial({color:0x8a5a2a}));wh.add(rim);
      for(var k=0;k<4;k++){var sp=C.lm(wh,.4,.01,.01,0x8a5a2a,0,0,0);sp.rotation.z=k*PI/4;}
      g.add(wh);C.cone(g,.03,.2,0xe8dcc0,0,.7,-.0,PI/2);
    });
    anims.push(function(t){if(wh){whs=Math.max(0,whs-.012);wh.rotation.z=-t*(.4+whs*6);}});
    msgs('work:spinningwheel','f2spinwheel',-4.6,.6,-29.2,.4,['🧶 גלגל טוויה. סבתא טוותה פה צמר לפני החג, עד שהכול היה מוכן.','הגלגל מסתובב וחוט עדין נמשך ממנו. כמעט כמו בסיפורים.','מי שטווה חוט ארוך יכול לטפס עליו. זה לא אמיתי, אל תנסו.'],'pick',function(){whs=1;});
    /* 5. חדר המוזיקה: תוף יד שקופץ בלחיצה */
    var drm=null,dh=0;
    grp(10.4,-27.1,0,function(g){
      drm=new T.Group();C.lc(drm,.2,.17,.28,0xa84a2a,0,.28,0);C.lc(drm,.205,.205,.02,0xf0e6c8,0,.43,0);C.lc(drm,.206,.17,.02,0xb8923a,0,.14,0);g.add(drm);
    });
    anims.push(function(t){if(drm){dh=Math.max(0,dh-.03);drm.scale.set(1+dh*.1,1-dh*.08,1+dh*.1);}});
    msgs('music:drum','f2drum',10.4,.5,-27.1,.4,['🥁 תוף. בום בום! בלי מקל כלום לא יוצא, אבל האגודל עושה את העבודה.','התוף ענה: "בום". כך נקרא דיאלוג בשפת התיפוף.','כל השכנים כבר מכירים את הקצב הזה של חנוכה.'],'bad',function(){dh=1;});
    /* 6. חדר המשחקים: סביבון ענק על הרצפה שמסתובב בלחיצה */
    var tp=null,tps=0;
    grp(3.85,-33.45,0,function(g){
      tp=new T.Group();C.cone(tp,.2,.3,0xd23a3a,0,.15,0,PI);C.lc(tp,.2,.2,.08,0x2a62a8,0,.34,0);C.lc(tp,.03,.03,.14,0xb8923a,0,.46,0);g.add(tp);
    });
    anims.push(function(t){if(tp){tps=Math.max(0,tps-.01);tp.rotation.y=t*(.5+tps*14);tp.rotation.z=Math.sin(t*3)*.03*tps;}});
    msgs('games:bigdreidel','f2bigdreidel',3.85,.3,-33.45,.4,['🕎 סביבון ענק. נ, ג, ה, פ: ואיפה השפע? כאן!','הסביבון הסתובב ועצר על האות ג. גדול היה הנס.','אם תסובבו אותו מספיק חזק, הוא ינסה לברוח מהחדר.'],'ok',function(){tps=1.5;});
    /* 7. המרפסת: פעמוני רוח מתנדנדים */
    var chm=null;
    grp(-6.8,-30.8,0,function(g){
      C.lm(g,.3,.02,.02,WD,0,2.3,0);chm=new T.Group();chm.position.set(0,2.3,0);
      [[-.1,.35],[0,.5],[.1,.28]].forEach(function(q){C.lc(chm,.012,.012,q[1],0xc8d4e0,q[0],-q[1]/2-.1,0);});C.ell(chm,.05,.03,.05,BR,0,-.02,0);g.add(chm);
    });
    var cwg=0;
    anims.push(function(t){if(chm){cwg=Math.max(0,cwg-.01);chm.rotation.z=Math.sin(t*1.3)*.08+Math.sin(t*9)*cwg*.2;chm.rotation.x=Math.cos(t*1.1)*.05;}});
    msgs('balc:windchime','f2windchime',-6.8,2.0,-30.8,.4,['🎐 פעמוני רוח. הרוח הלילית מנגנת אותם בלי תווים.','צלצול דק מהמרפסת: הרוח מחכה שמישהו יקשיב.','הצליל ממש נעים, אבל החתול של השכנים לא מסכים.'],'ok',function(){cwg=1.5;});
    /* 8. הספרייה: ינשוף על מוט מסובב ראש */
    var owl=null;
    grp(11.4,-25.2,-PI/2,function(g){
      C.lc(g,.02,.02,.3,WD,0,.95,0);C.lm(g,.03,.03,.3,WD,0,1.1,0);
      owl=new T.Group();owl.position.set(0,1.28,0);C.ell(owl,.08,.11,.07,0x8a6a4a,0,0,0);var hd=new T.Group();hd.position.set(0,.14,0);C.ell(hd,.07,.06,.06,0x8a6a4a,0,0,0);
      C.ell(hd,.025,.025,.02,0xfff0b0,-.03,.01,.055);C.ell(hd,.025,.025,.02,0xfff0b0,.03,.01,.055);C.ell(hd,.01,.01,.01,0x1a1a1a,-.03,.01,.07);C.ell(hd,.01,.01,.01,0x1a1a1a,.03,.01,.07);C.cone(hd,.012,.03,0xe0a030,0,-.02,.07,PI/2);
      owl.add(hd);owl.userData.hd=hd;g.add(owl);
    });
    var ow=0;
    anims.push(function(t){if(owl){ow=Math.max(0,ow-.01);owl.userData.hd.rotation.y=Math.sin(t*.6)*.6+ow*Math.sin(t*10)*.9;}});
    msgs('lib:perchowl','f2perchowl',11.3,1.3,-25.2,.35,['🦉 ינשוף ספרייה. מסובב ראש לשני הכיוונים, ומחכה לשאלה חכמה.','"הו הו" אמר הינשוף, אבל בלי הברות הוא לא מסביר כלום.','הינשוף קורא רק ספרים שיש בהם ציורים של עכברים.'],'pick',function(){ow=1.2;});
    /* 9. חדר הילדים: רכבת צעצוע על מסלול עגול */
    var tr=null;
    grp(7.6,-19.0,0,function(g){
      var ring=new T.Mesh(new T.TorusGeometry(.42,.012,4,24),new T.MeshBasicMaterial({color:0x5a3a20}));ring.rotation.x=PI/2;ring.position.y=.02;g.add(ring);
      tr=new T.Group();[[0,0xd23a3a],[.16,0x2a62a8],[.32,0xe8c23a]].forEach(function(c,i){C.lm(tr,.12,.09,.09,c[1],0,.07,-c[0]);});
      tr.children[0].scale.y=1.3;g.add(tr);
    });
    var tsp=1;
    anims.push(function(t){if(tr){tsp=Math.max(1,tsp-.01);var a=-t*.8*tsp;tr.position.set(Math.cos(a)*.42,0,Math.sin(a)*.42);tr.rotation.y=-a+PI;}});
    msgs('nurs:train','f2train',7.6,.2,-19.0,.5,['🚂 רכבת צעצוע על מסלול עגול. צ׳ו צ׳ו! היא נוסעת לבית של סבתא.','הקטר אדום, הקרון כחול, והמטען צהוב: דגל אחד של חג.','לחצתם על כפתור המהירות והרכבת נוסעת מהר. לא לכולם נעים.'],'ok',function(){tsp=4;});
    /* 10. גלריית האבות: עכבר רץ לאורך הקיר */
    var ms=null;
    grp(0,0,0,function(g){
      ms=new T.Group();C.ell(ms,.05,.035,.035,0x8a8a92,0,.04,0);C.ell(ms,.03,.025,.025,0x8a8a92,.06,.04,0);C.ell(ms,.014,.014,.01,0xd8a0a0,.06,.065,.015);C.lm(ms,.1,.004,.004,0xc8a0a0,-.1,.03,0);g.add(ms);
    });
    anims.push(function(t){if(ms){var p=(t*.1)%2,q=p<1?p:2-p;ms.position.set(-2.7,0,-17.5-q*15.5);ms.rotation.y=p<1?PI/2:-PI/2;}});
    F('hall:mouse');
  });}catch(e){try{console.error('r5_floor2 objects',e);}catch(_){}}
  C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});
});
