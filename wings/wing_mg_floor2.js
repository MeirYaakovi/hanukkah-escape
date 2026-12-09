/* wing_mg_floor2: משחקי חדר מותאמים לקומה השנייה (f2_nurs, f2_master, f2_balc) */
addWing('wing_mg_floor2',function(C){
  var last={};
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='overflow:hidden;padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
  function def(id,fn){
    var f=function(box,done){var g={dead:false,won:false};last[id]&&(last[id].dead=true);last[id]=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      fn(box,g);};
    f.roomId=id;f.solveForTest=function(box){var g=last[id];if(g&&g.solve)g.solve(box);};C.roomGames[id]=f;
    (C.feats=C.feats||[]).push('mgf2:'+id);}

  /* 1. חדר הילדים: מגדל הדובונים (מגדלי האנוי עם 4 טבעות) */
  def('f2_nurs',function(box,g){
    head(box,'🧸 מגדל הדובונים','העבירו את כל הדובונים מהמוט הימני אל המוט השמאלי, בלי להניח דובון גדול על קטן. הקישו על מוט כדי לקחת את העליון, ואז על מוט היעד.');
    var N=4,pegs=[[],[],[]],sel=-1,moves=0,i;
    for(i=N;i>=1;i--)pegs[2].push(i);
    var info=el('div','text-align:center;font-size:14px;min-height:20px;margin-bottom:4px;color:#bfe3ff',null,box);
    var area=el('div','display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;direction:ltr;max-width:330px;margin:0 auto',null,box);
    var cols=['#e0a060','#d86a6a','#6aa8e0','#8ad07a'];
    var pb=[];
    function draw(){
      for(var p=0;p<3;p++){var b=pb[p];b.textContent='';b.style.borderColor=sel===p?'#ffd24a':'rgba(255,255,255,.25)';
        var stack=el('div','display:flex;flex-direction:column-reverse;align-items:center;justify-content:flex-start;height:170px;width:100%;position:relative',null,b);
        el('div','position:absolute;bottom:0;width:6px;height:100%;background:#8a6a3a;border-radius:3px;z-index:0',null,stack);
        pegs[p].forEach(function(d,k){el('div','position:relative;z-index:1;height:28px;margin-top:2px;border-radius:14px;width:'+(26+d*18)+'%;background:'+cols[d-1]+';display:flex;align-items:center;justify-content:center;font-size:18px;box-shadow:0 2px 4px rgba(0,0,0,.4)',(k===pegs[p].length-1&&sel===p)?'⬆️':'🧸',stack);});}
      info.textContent='מהלכים: '+moves;}
    function tap(p){if(g.won)return;
      if(sel<0){if(!pegs[p].length){sfx('bad');return;}sel=p;sfx('pick');draw();return;}
      if(sel===p){sel=-1;draw();return;}
      var d=pegs[sel][pegs[sel].length-1],t=pegs[p][pegs[p].length-1];
      if(t&&t<d){sfx('bad');info.textContent='אי אפשר: דובון גדול על קטן!';sel=-1;setTimeout(draw,700);return;}
      pegs[sel].pop();pegs[p].push(d);sel=-1;moves++;sfx('pick');draw();
      if(pegs[0].length===N&&!g.won)setTimeout(function(){g.win('העברתם את כל הדובונים בכללים: מי שמתכנן קדימה מצליח.');},300);}
    for(i=0;i<3;i++)(function(p){var b=el('button',BTN+'height:190px;padding:6px 2px;display:block',null,area);pb.push(b);b.onclick=function(){tap(p);};})(i);
    var rs=el('button',BTN+'display:block;margin:8px auto 0;padding:0 18px;font-size:15px',null,box);rs.textContent='🔄 מחדש';
    rs.onclick=function(){pegs=[[],[],[]];for(var k=N;k>=1;k--)pegs[2].push(k);sel=-1;moves=0;draw();};
    draw();
    g.solve=function(){
      function mv(n,a,c,b){if(n===0)return;mv(n-1,a,b,c);tap(a);tap(c);mv(n-1,b,c,a);}
      rs.click();mv(N,2,0,1);};
  });

  /* 2. חדר השינה: קופסת התכשיטים (ניחוש סדר 4 אבנים, בסגנון מאסטרמיינד) */
  def('f2_master',function(box,g){
    head(box,'💎 קופסת התכשיטים','בקופסה סדר סודי של ארבע אבנים (אפשר אבן חוזרת). סדרו ניחוש ובדקו: ⚫ אבן נכונה במקום הנכון, ⚪ אבן נכונה במקום אחר.');
    var G=['🔴','🔵','🟢','🟡','🟣'],secret=[0,0,0,0].map(function(){return Math.floor(Math.random()*5);}),cur=[0,1,2,3],tries=0;
    var slots=[],row=el('div','display:flex;gap:8px;direction:ltr;justify-content:center;margin-bottom:8px',null,box);
    function draw(){for(var i=0;i<4;i++)slots[i].textContent=G[cur[i]];}
    for(var i=0;i<4;i++)(function(i){var b=el('button',BTN+'width:64px;height:64px;font-size:34px',null,row);slots.push(b);b.onclick=function(){if(g.won)return;cur[i]=(cur[i]+1)%5;sfx('pick');draw();};})(i);
    var chk=el('button',BTN+'display:block;width:100%;height:52px;background:#7a2a5a;font-size:18px',null,box);chk.textContent='🔍 בדקו את הניחוש';
    var log=el('div','margin-top:8px;font-size:15px;text-align:center;line-height:1.7;max-height:150px;overflow:auto;direction:ltr',null,box);
    function score(a,s){var bl=0,wh=0,ca=[0,0,0,0,0],cs=[0,0,0,0,0],k;for(k=0;k<4;k++){if(a[k]===s[k])bl++;else{ca[a[k]]++;cs[s[k]]++;}}for(k=0;k<5;k++)wh+=Math.min(ca[k],cs[k]);return [bl,wh];}
    chk.onclick=function(){if(g.won)return;tries++;var r=score(cur,secret);
      var line=el('div',null,null,log);line.textContent=tries+'.  '+cur.map(function(v){return G[v];}).join(' ')+'   →   '+'⚫'.repeat(r[0])+'⚪'.repeat(r[1])+(r[0]+r[1]===0?'✖':'');log.scrollTop=log.scrollHeight;
      if(r[0]===4)setTimeout(function(){g.win('פתחתם את קופסת התכשיטים: ניחוש שיטתי לפי הרמזים.');},300);else sfx('bad');};
    draw();
    g.solve=function(){cur=secret.slice();draw();chk.click();};
  });

  /* 3. המרפסת: גשר הרוח, ארבעה אנשים ופנס אחד */
  def('f2_balc',function(box,g){
    head(box,'🏮 גשר הרוח','ארבעה בני משפחה חייבים לחצות גשר צר בחושך עם פנס אחד. על הגשר לכל היותר שניים ביחד, והם הולכים בקצב של האיטי. הפנס חייב ללוות כל חצייה. תנו לכולם לעבור תוך 17 דקות.');
    var P=[['👧','ילדה',1],['👦','ילד',2],['👩','אמא',5],['👴','סבא',10]],side=[0,0,0,0],lamp=0,time=0,sel=[];
    var tm=el('div','text-align:center;font-size:16px;font-weight:bold;color:#ffd24a;margin-bottom:6px',null,box);
    var area=el('div','display:grid;grid-template-columns:1fr 1fr;gap:8px;direction:rtl',null,box);
    var colA=el('div','display:flex;flex-direction:column;gap:6px;padding:6px;border-radius:12px;background:rgba(255,255,255,.06)',null,area),colB=el('div','display:flex;flex-direction:column;gap:6px;padding:6px;border-radius:12px;background:rgba(80,120,60,.18)',null,area);
    var pbtn=[],lampEl=el('div','text-align:center;font-size:15px;margin:6px 0',null,box);
    var go=el('button',BTN+'display:block;width:100%;height:50px;background:#8a5a1a;font-size:17px',null,box);
    var rs=el('button',BTN+'display:block;margin:8px auto 0;padding:0 18px;font-size:15px',null,box);rs.textContent='🔄 מחדש';
    var msg=el('div','text-align:center;margin-top:6px;min-height:20px;font-size:14px',null,box);
    function draw(){colA.textContent='';colB.textContent='';el('div','font-size:12px;opacity:.7;text-align:center','צד הבית',colA);el('div','font-size:12px;opacity:.7;text-align:center','צד המרפסת (היעד)',colB);
      pbtn=[];P.forEach(function(p,i){var b=el('button',BTN+'font-size:16px;padding:4px;'+(sel.indexOf(i)>=0?'border-color:#ffd24a;background:rgba(255,210,74,.25);':''),p[0]+' '+p[1]+' ('+p[2]+')',side[i]?colB:colA);pbtn[i]=b;
        b.onclick=function(){if(g.won)return;if(side[i]!==lamp){sfx('bad');msg.textContent='הפנס בצד השני.';return;}var k=sel.indexOf(i);if(k>=0)sel.splice(k,1);else{if(sel.length>=2)sel.shift();sel.push(i);}msg.textContent='';draw();};});
      tm.textContent='⏱️ זמן: '+time+' מתוך 17 דקות';lampEl.textContent='🏮 הפנס בצד '+(lamp?'המרפסת':'הבית');
      go.textContent=lamp?'⬅️ החזירו את הפנס עם הנבחרים':'➡️ חצו עם הנבחרים';}
    function cross(){if(g.won||!sel.length)return;var t=0;sel.forEach(function(i){t=Math.max(t,P[i][2]);side[i]=lamp?0:1;});time+=t;lamp=lamp?0:1;sel=[];sfx('pick');draw();
      if(side.every(function(s){return s;})){if(time<=17)setTimeout(function(){g.win('כולם חצו ב-'+time+' דקות: לפעמים הכי מהר זה לשלוח את האיטיים ביחד.');},300);else{msg.textContent='כולם עברו אבל לקח '+time+' דקות. נסו שוב.';sfx('bad');}}
      else if(time>=17){msg.textContent='נגמר הזמן: הנר בפנס כבה. מתחילים מחדש.';sfx('bad');setTimeout(reset,1200);}}
    function reset(){side=[0,0,0,0];lamp=0;time=0;sel=[];msg.textContent='';draw();}
    go.onclick=cross;rs.onclick=reset;draw();
    g.solve=function(){[[[0,1]],[[0]],[[2,3]],[[1]],[[0,1]]].forEach(function(s){sel=s[0].slice();cross();});};
  });

  /* ===== חפצים חדשים בקומה השנייה (נבנים ב-C.atY, בלי הצללה, אנימציה זולה) ===== */
  try{(function(){
    var T=C.THREE,PI=Math.PI,Y0=3.6;
    C.feat=C.feat||[];C.feats=C.feats||[];
    function FZ(id){C.feats.push('mgf2obj:'+id);}
    function grp(x,z,ry,fn){var g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry||0;fn(g);g.traverse(function(o){if(o.isMesh){o.castShadow=false;o.receiveShadow=false;}});C.scene.add(g);return g;}
    function bm(hex){return new T.MeshBasicMaterial({color:hex});}
    function hint(item,x,y,z,r,msgs,snd){var n=0;C.mkHit(item,x,y,z,r);C.items[item]=function(){C.sfx(snd||'pick');C.toast(msgs[n++%msgs.length]);};}
    var anims=[];
    C.atY(Y0,function(){
      var BR=0xb8923a,WD=0x6a4524,WH=0xece4d0;
      /* 1. גלריית האבות: זוג מנורות רצפה עם להבות מרצדות */
      var flames=[];
      [[-2.45,-33.1,0],[-2.45,-16.9,0]].forEach(function(q){
        grp(q[0],q[1],q[2],function(g){
          C.lc(g,.16,.2,.05,BR,0,.025,0);C.lc(g,.025,.04,1.15,BR,0,.62,0);C.ell(g,.05,.05,.05,BR,0,.74,0);
          [-1,0,1].forEach(function(s){C.lm(g,.01,.01,.01,BR,0,0,0);var arm=C.lm(g,.2,.02,.02,BR,s*.1,1.15,0);arm.position.x=s*.1;if(s)arm.rotation.z=s*.0;
            C.lc(g,.03,.025,.1,WH,s*.2,1.26,0);var f=new T.Mesh(new T.SphereGeometry(1,6,5),bm(0xffc24a));f.scale.set(.018,.04,.018);f.position.set(s*.2,1.35,0);g.add(f);flames.push(f);});
          C.lm(g,.4,.015,.015,BR,0,1.1,0);
        });
      });
      anims.push(function(t){var q=Math.sin(t*11)*.12+Math.sin(t*17.3)*.08;for(var i=0;i<flames.length;i++){var k=1+q*(i%2?1:-1);flames[i].scale.set(.018*k,.04*(2-k),.018*k);}});
      C.mkHit('f2candel',-2.45,1.2,-33.1,.35);C.mkHit('f2candel',-2.45,1.2,-16.9,.35);
      var cn=0,cm=['🕯️ מנורת רצפה מפליז עם שלושה נרות. הלהבות מרצדות כמו בבית של סבתא.','בגלריה הזאת תמיד מרגישים שהאבות מסתכלים. הנרות עוזרים להם לראות.','🔥 שימו לב: הנרות כאן אמיתיים, אבל מרחוק נראה שהם נדלקים מעצמם.'];
      C.items.f2candel=function(){C.sfx('pick');C.toast(cm[cn++%cm.length]);};FZ('hall_candelabra');
      /* 3. חדר הילדים: בית בובות עם חלונות מוארים */
      var dh=grp(6.3,-16.65,PI,function(g){
        C.lm(g,.7,.04,.4,WD,0,.35,0);C.lm(g,.7,.7,.04,0xe8d8b8,0,.72,-.18);C.lm(g,.04,.7,.36,0xe0cfae,-.33,.72,0);C.lm(g,.04,.7,.36,0xe0cfae,.33,.72,0);C.lm(g,.66,.03,.36,WD,0,.72,0);
        C.cone(g,.3,.28,0xb04a3a,0,1.22,-.02);g.children[g.children.length-1].rotation.y=PI/4;g.children[g.children.length-1].scale.set(1.3,1,.8);
        C.lm(g,.12,.18,.02,0x5a3a20,-.15,.46,.19);var w1=new T.Mesh(new T.PlaneGeometry(.1,.1),bm(0xffe28a));w1.position.set(.12,.5,.0);w1.position.z=-.158;g.add(w1);
        var w2=new T.Mesh(new T.PlaneGeometry(.1,.1),bm(0xffe28a));w2.position.set(-.12,.9,-.158);g.add(w2);
        C.lm(g,.1,.1,.1,0xd23a4a,.2,.4,.1);C.ell(g,.05,.05,.05,0xf0c8a0,.2,.52,.1);
      });
      C.mkHit('f2dollhouse',6.3,.8,-16.65,.5);var dn=0,dm=['🏠 בית בובות עם גג אדום. בתוכו משפחה זעירה שמדליקה נרות חנוכה בחלון.','בקומה העליונה יש חדר קטן עם מיטה בגודל של אצבע 🛏️','מישהו סידר את הרהיטים בבית הבובות בדיוק כמו בטירה. אפילו הוילונות!'];
      C.items.f2dollhouse=function(){C.sfx('pick');C.toast(dm[dn++%dm.length]);};FZ('nurs_dollhouse');
      /* 5. המרפסת: בית אוכל לציפורים עם ציפור מתנדנדת */
      var bird=null;
      grp(-9.6,-33.2,0,function(g){
        C.lc(g,.025,.03,1.5,WD,0,.75,0);C.lm(g,.3,.03,.3,WD,0,1.5,0);C.lm(g,.26,.2,.26,0x9a6a3a,0,1.62,0);C.cone(g,.24,.16,0x7a2a2a,0,1.8,0);g.children[g.children.length-1].rotation.y=PI/4;
        C.lm(g,.08,.08,.02,0x1a1208,0,1.62,.135);
        bird=new T.Group();bird.position.set(.2,1.57,0);C.ell(bird,.045,.04,.04,0xc84a2a,0,.04,0);C.ell(bird,.025,.025,.025,0xc84a2a,.04,.08,0);C.cone(bird,.01,.03,0xf0b030,.075,.08,0,-PI/2);g.add(bird);
      });
      anims.push(function(t){if(bird){bird.rotation.z=Math.sin(t*2.2)*.12;bird.position.y=1.57+Math.max(0,Math.sin(t*4.4))*.015;}});
      C.mkHit('f2feeder',-9.6,1.6,-33.2,.4);var fn2=0,fm=['🐦 בית אוכל לציפורים. ציפור קטנה אדומה מנקרת גרגירים, ולא מסכימה לשתף.','בבית יש זרעי חמניות. מי שלא ידע, זה לא אוכל לבני אדם!','הציפור מסתכלת עליכם בעין אחת ומחליטה אם אתם מסוכנים 🐤'];
      C.items.f2feeder=function(){C.sfx('ok');C.toast(fm[fn2++%fm.length]);};FZ('balc_birdfeeder');
      /* 6. הספרייה: גלובוס עומד מסתובב */
      var glb=null;
      grp(11.2,-21.7,0,function(g){
        C.lc(g,.12,.14,.03,WD,0,.015,0);C.lc(g,.02,.025,.75,WD,0,.4,0);C.lc(g,.2,.12,.02,BR,0,.78,0);
        glb=new T.Group();glb.position.set(0,1.02,0);glb.rotation.z=.4;var sph=C.ell(glb,.2,.2,.2,0x2a5a8a,0,0,0,.5);
        C.ell(glb,.205,.12,.1,0x4a8a4a,.05,.05,.12,.8);C.ell(glb,.1,.15,.1,0x4a8a4a,-.12,-.02,-.14,.8);g.add(glb);
        C.lm(g,.012,.012,.012,BR,0,1.24,0);
      });
      anims.push(function(t){if(glb)glb.rotation.y=t*.35;});
      C.mkHit('f2globe',11.2,1.0,-21.7,.4);var gn=0,gm=['🌍 גלובוס עומד. האצבע שלכם עצרה אותו על ישראל, כמובן 🇮🇱','המפה ישנה: חלק מהמדינות כבר שינו שם, וחלק מהחידות עדיין לא.','הגלובוס מסתובב לאט. נסו להסתובב איתו ולחפש את ירושלים.'];
      C.items.f2globe=function(){C.sfx('pick');C.toast(gm[gn++%gm.length]);};FZ('lib_globe');
      /* 7. סדנת התפירה: סל רקמה עם כדורי צמר */
      grp(-4.35,-26.5,0,function(g){
        C.lc(g,.22,.17,.22,0xb8925a,0,.11,0);C.lc(g,.23,.22,.02,0x8a6a3a,0,.23,0);
        [[0xd23a4a,-.07,.0],[0x2a62a8,.08,.05],[0xe8c23a,0,-.08],[0x3a8a44,.1,-.06]].forEach(function(y){C.ell(g,.06,.06,.06,y[0],y[1],.25,y[2],.95);});
        C.lm(g,.012,.2,.012,0xc0c0c8,.1,.33,.02);g.children[g.children.length-1].rotation.z=.4;
      });
      C.mkHit('f2sewbasket',-4.35,.3,-26.5,.4);var sn=0,sm=['🧶 סל רקמה מלא כדורי צמר: אדום, כחול, צהוב וירוק. בדיוק הצבעים של דגלי החג.','מחט נעוצה בסל. בואו נזהר, כבר כמעט נדקרתי ממבט אחד.'];
      C.items.f2sewbasket=function(){C.sfx('pick');C.toast(sm[sn++%sm.length]);};FZ('work_basket');
      /* 8. חדר המשחקים: מגדל קוביות שמתנדנד בלחיצה */
      var jg=null,jw=0;
      grp(8.4,-32.2,0,function(g){
        g.position.y=.76;jg=new T.Group();g.add(jg);
        for(var r=0;r<9;r++){var hz=r%2;for(var k=-1;k<=1;k++){var m=C.lm(jg,hz?.06:.06*3,.04,hz?.06*3:.06,r%3?0xb88a50:0xc89a5a,hz?0:0,.02+r*.042,0);m.position.set(hz?(k*.065):0,.02+r*.042,hz?0:(k*.065));m.scale.set(hz?1:1,1,1);m.geometry=new T.BoxGeometry(hz?.06:.19,.04,hz?.19:.06);}}
      });
      anims.push(function(t){if(jg&&jw>0){jw=Math.max(0,jw-.016);jg.rotation.z=Math.sin(t*22)*.05*jw;jg.rotation.x=Math.cos(t*19)*.04*jw;}});
      C.mkHit('f2jenga',8.4,1.0,-32.2,.35);var jn=0,jm=['🧱 מגדל קוביות עץ. כל אחד כאן יודע: מי שמוציא את הקובייה הלא נכונה מפיל הכול!','המגדל מתנדנד... מתנדנד... ועומד! 😅','פעם אחת הוא נפל על החתול. החתול עדיין מרגיש פגוע.'];
      C.items.f2jenga=function(){jw=1.2;C.sfx('bad');C.toast(jm[jn++%jm.length]);};FZ('games_jenga');
      /* 9. חדר המוזיקה: מעמד תווים עם דף */
      grp(7.0,-27.2,PI,function(g){
        C.lc(g,.1,.13,.03,0x1a1a1a,0,.015,0);C.lc(g,.012,.016,.95,0x1a1a1a,0,.5,0);
        var pg=C.lm(g,.5,.34,.02,0x1a1a1a,0,1.1,0);pg.rotation.x=-.2;
        var tx=C.canvasTex(128,96,function(c,w,h){c.fillStyle='#f3ead0';c.fillRect(0,0,w,h);c.strokeStyle='#4a3a20';c.lineWidth=1;for(var r=0;r<3;r++){for(var l=0;l<5;l++){c.beginPath();c.moveTo(8,18+r*26+l*3);c.lineTo(w-8,18+r*26+l*3);c.stroke();}c.fillStyle='#2a1a0a';for(var n=0;n<5;n++){c.beginPath();c.ellipse(18+n*22,20+r*26+((n*2+r)%4)*3,2.6,2,-.3,0,6.3);c.fill();}}});
        var sh=new T.Mesh(new T.PlaneGeometry(.46,.3),new T.MeshBasicMaterial({map:tx}));sh.position.set(0,1.1,.012);sh.rotation.x=-.2;g.add(sh);
      });
      C.mkHit('f2musicstand',7.0,1.1,-27.2,.4);var mn=0,mm=['🎼 מעמד תווים עם דף ישן. כל התווים מסומנים בעיפרון: "לאט יותר!"','על המעמד נשארה הערה: "המנגינה הבאה מחכה לכם בפסנתר".'];
      C.items.f2musicstand=function(){C.sfx('pick');C.toast(mm[mn++%mm.length]);};FZ('music_stand');
    });
    C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});
    C.feat.push&&C.feat.push('mgf2_objects');
  })();}catch(e){try{console.error('wing_mg_floor2 objects',e);}catch(_){}}
});
