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

  /* 4. גלריית האבות: סדר הדורות (סידור לפי גיל לפי רמזים, שנים אקראיות בכל פעם) */
  def('f2_hall',function(box,g){
    head(box,'🖼️ סדר הדורות','הדיוקנאות בגלריה התבלבלו. לפי הרמזים, הקישו על בני המשפחה לפי הסדר, מהמבוגר ביותר אל הצעיר ביותר.');
    var NM=['סבא יוסף','סבתא מרים','דוד אליהו','דודה רחל','סבא שמעון','סבתא חנה'];
    var five=shuf(NM).slice(0,5),order=five.slice();/* order[0] מבוגר ביותר */
    var clues=[],k;
    for(k=0;k<4;k++)clues.push(order[k]+' נולד/ה לפני '+order[k+1]+'.');
    clues=shuf(clues);
    var cl=el('div','font-size:14px;line-height:1.7;background:rgba(255,255,255,.07);border-radius:10px;padding:8px 10px;margin-bottom:8px',null,box);
    clues.forEach(function(c,i){el('div',null,(i+1)+'. '+c,cl);});
    var slots=el('div','display:flex;gap:4px;direction:rtl;justify-content:center;margin-bottom:8px;flex-wrap:wrap',null,box);
    var pool=el('div','display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;direction:rtl',null,box);
    var picked=[],msg=el('div','text-align:center;min-height:20px;font-size:14px;margin-top:8px;color:#ffd9a0',null,box);
    var pb=shuf(five).map(function(n){var b=el('button',BTN+'font-size:15px;padding:8px 4px;height:60px;white-space:normal;line-height:1.2','🖼️ '+n,pool);b.dataset.n=n;return b;});
    function draw(){slots.textContent='';for(var i=0;i<5;i++)el('div','min-width:58px;height:46px;border:2px dashed rgba(255,255,255,.3);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:12px;text-align:center;padding:2px',picked[i]||(i===0?'מבוגר':i===4?'צעיר':''),slots);
      pb.forEach(function(b){var u=picked.indexOf(b.dataset.n)>=0;b.style.opacity=u?.3:1;});}
    function tap(n){if(g.won||picked.indexOf(n)>=0)return;picked.push(n);sfx('pick');
      if(picked.length===5){var ok=picked.every(function(v,i){return v===order[i];});
        if(ok){draw();setTimeout(function(){g.win('סידרתם את הדורות לפי הרמזים: מי שמסיק מכל הרמזים יחד מגיע לסדר הנכון.');},300);return;}
        sfx('bad');msg.textContent='הסדר לא מסתדר עם הרמזים. נסו שוב.';picked=[];}
      draw();}
    pb.forEach(function(b){b.onclick=function(){tap(b.dataset.n);msg.textContent=picked.length?'':msg.textContent;};});
    var rs=el('button',BTN+'display:block;margin:8px auto 0;padding:0 18px;font-size:15px','🔄 מחדש',box);rs.onclick=function(){picked=[];msg.textContent='';draw();};
    draw();
    g.solve=function(){picked=[];order.forEach(function(n){tap(n);});};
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

      /* ---- ריצה 5: חפצים ומיני-משחקי חפץ ---- */
      function act(x0,x1,z0,z1){return typeof camera!=='undefined'&&camera.position.y>4.4&&camera.position.x>x0-1&&camera.position.x<x1+1&&camera.position.z>z0-1&&camera.position.z<z1+1;}
      function tmesh(g,geo,hex,x,y,z){var m=new T.Mesh(geo,bm(hex));m.position.set(x,y,z);g.add(m);return m;}
      /* 2. חדר השינה: זוג פמוטי קיר עם להבות מרצדות */
      var sFl=[];
      [-9.6,-5.4].forEach(function(x){grp(x,-21.56,0,function(g){
        C.lm(g,.08,.2,.015,BR,0,1.85,.01);C.lm(g,.025,.025,.14,BR,0,1.78,.08);C.lc(g,.05,.035,.03,BR,0,1.73,.15);
        C.lc(g,.018,.018,.12,WH,0,1.82,.15);sFl.push(tmesh(g,new T.SphereGeometry(1,6,5),0xffc24a,0,1.92,.15));sFl[sFl.length-1].scale.set(.014,.03,.014);
      });C.mkHit('f2sconce',x,1.85,-21.4,.3);});
      var scn=0,scm=['🕯️ פמוט קיר מפליז. נר בלילה שמאיר את החדר בעדינות.','הנר בפמוט הוא נר חנוכה שנשאר מהשנה שעברה. סבתא לא זורקת כלום.'];
      C.items.f2sconce=function(){C.sfx('pick');C.toast(scm[scn++%scm.length]);};FZ('master_sconce');
      /* 3. סדנת התפירה: מסגרת רקמה על הקיר */
      grp(-9.0,-26.04,PI,function(g){
        var tx=C.canvasTex(128,128,function(c,w,h){c.fillStyle='#f1e6cc';c.fillRect(0,0,w,h);c.strokeStyle='#2a62a8';c.lineWidth=5;c.beginPath();for(var i=0;i<3;i++){var a=-Math.PI/2+i*2*Math.PI/3;c.lineTo(64+34*Math.cos(a),66+34*Math.sin(a));}c.closePath();c.stroke();c.beginPath();for(i=0;i<3;i++){a=Math.PI/2+i*2*Math.PI/3;c.lineTo(64+34*Math.cos(a),66+34*Math.sin(a));}c.closePath();c.stroke();c.fillStyle='#8a1a26';c.font='bold 15px sans-serif';c.textAlign='center';c.fillText('חג אורים',64,118);});
        var d=tmesh(g,new T.CircleGeometry(.2,20),0xffffff,0,1.65,.012);d.material=new T.MeshBasicMaterial({map:tx});
        var r=new T.Mesh(new T.TorusGeometry(.205,.014,6,22),bm(0x7a5028));r.position.set(0,1.65,.02);g.add(r);C.lm(g,.03,.04,.03,0xb8923a,0,1.88,.03);
      });
      C.mkHit('f2hoop',-9.0,1.65,-26.2,.35);var hn=0,hm=['🪡 מסגרת רקמה עם מגן דוד תפור בחוט כחול. כל תפר נעשה ביד.','בתחתית הרקמה כתוב "חג אורים". הרקמה הושלמה בחנוכה לפני שנים רבות.'];
      C.items.f2hoop=function(){C.sfx('pick');C.toast(hm[hn++%hm.length]);};FZ('work_hoop');
      /* 4. חדר המוזיקה: תוף מרים תלוי על הקיר, מצלצל בלחיצה (מיני-משחק מקצב) */
      var tamb=null,tshake=0,tcount=0;
      grp(10.4,-30.16,0,function(g){
        tamb=new T.Group();tamb.position.set(0,1.75,.05);g.add(tamb);
        var ring=new T.Mesh(new T.TorusGeometry(.17,.03,6,22),bm(0x8a5a2c));tamb.add(ring);
        var hd=new T.Mesh(new T.CircleGeometry(.17,20),bm(0xe8dcc0));hd.position.z=-.005;tamb.add(hd);
        for(var i=0;i<6;i++){var a=i*Math.PI/3,zl=tmesh(tamb,new T.CylinderGeometry(.035,.035,.006,8),0xd8b84a,.17*Math.cos(a),.17*Math.sin(a),.035);zl.rotation.x=PI/2;}
      });
      anims.push(function(t){if(tamb&&tshake>0&&act(3.4,11.8,-30.2,-26.6)){tshake=Math.max(0,tshake-.02);tamb.rotation.z=Math.sin(t*40)*.25*tshake;}});
      C.mkHit('f2tambourine',10.4,1.75,-30.0,.35);var tm2=['🥁 תוף מרים: אחת, שתיים, שלוש... ','🎶 קצב יפה! עוד פעם?','🪘 ארבע פעמים ברצף: זה כבר ריקוד!'];
      C.items.f2tambourine=function(){tshake=1;tcount++;C.sfx(tcount%4===0?'ok':'pick');C.toast(tcount%4===0?'🎉 ריקוד סביבונים! ארבע נקישות ברצף של מרים.':tm2[tcount%3]);};FZ('music_tambourine');
      /* 5. חדר המשחקים: פיניאטה בצורת סביבון, שלוש מכות ומתפזרות סוכריות (מיני-משחק חפץ) */
      var pin=null,pSw=0,pHits=0,pCandy=[],pT=0;
      grp(10.5,-31.3,0,function(g){
        pin=new T.Group();pin.position.set(0,3.2,0);g.add(pin);
        tmesh(pin,new T.CylinderGeometry(.008,.008,.9,4),0x8a6a3a,0,-.45,0);
        tmesh(pin,new T.ConeGeometry(.17,.26,4),0xd23a4a,0,-.95,0).rotation.x=PI;
        tmesh(pin,new T.BoxGeometry(.3,.2,.3),0x2a62a8,0,-.78,0);tmesh(pin,new T.BoxGeometry(.06,.1,.06),0xe8c23a,0,-.62,0);
        for(var i=0;i<8;i++){var cm=tmesh(g,new T.SphereGeometry(.03,5,4),[0xd23a4a,0x2a62a8,0xe8c23a,0x3a8a44][i%4],0,-9,0);cm.userData.v=[(Math.random()-.5)*1.2,Math.random()*.6+.3,(Math.random()-.5)*1.2];pCandy.push(cm);}
      });
      anims.push(function(t){if(!pin||!act(3.4,11.8,-33.8,-30.6))return;
        if(pSw>0){pSw=Math.max(0,pSw-.012);pin.rotation.z=Math.sin(t*9)*.4*pSw;pin.rotation.x=Math.cos(t*7)*.25*pSw;}
        if(pT>0){pT-=.016;for(var i=0;i<pCandy.length;i++){var c=pCandy[i],v=c.userData.v;c.position.x+=v[0]*.016;c.position.z+=v[2]*.016;v[1]-=.045;c.position.y+=v[1]*.016*3;if(c.position.y<.05){c.position.y=.05;v[1]=0;v[0]=0;v[2]=0;}}
          if(pT<=0){pin.visible=true;pCandy.forEach(function(c){c.position.set(0,-9,0);});}}
      });
      C.mkHit('f2pinata',10.5,2.3,-31.3,.45);
      C.items.f2pinata=function(){if(pT>0)return;pSw=1;pHits++;C.sfx('bad');
        if(pHits>=3){pHits=0;pin.visible=false;pT=3.2;pCandy.forEach(function(c,i){c.position.set(0,2.2,0);c.userData.v=[(Math.random()-.5)*1.2,Math.random()*.6+.3,(Math.random()-.5)*1.2];});C.toast('🎉 הפיניאטה נשברה! הסוכריות התפזרו על הרצפה. בחנוכה זה גלגלי שוקולד.');}
        else C.toast('🪅 פיניאטה סביבון. עוד '+(3-pHits)+' מכות!');};FZ('games_pinata');
      /* 6. חדר הילדים: מנורת לילה בצורת ירח */
      var moon=null;
      grp(5.4,-20.78,0,function(g){
        var tx=C.canvasTex(64,64,function(c,w,h){var r=c.createRadialGradient(32,32,4,32,32,30);r.addColorStop(0,'rgba(255,240,170,1)');r.addColorStop(.5,'rgba(255,220,120,.5)');r.addColorStop(1,'rgba(255,220,120,0)');c.fillStyle=r;c.fillRect(0,0,64,64);c.fillStyle='#fff2b8';c.beginPath();c.arc(32,32,15,0,6.3);c.fill();c.globalCompositeOperation='destination-out';c.beginPath();c.arc(39,28,13,0,6.3);c.fill();});
        moon=new T.Mesh(new T.PlaneGeometry(.5,.5),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false}));moon.position.set(0,1.25,-.005);g.add(moon);
      });
      anims.push(function(t){if(moon&&act(3.4,11.8,-20.8,-16.2))moon.material.opacity=.75+Math.sin(t*1.4)*.25;});
      C.mkHit('f2moonlight',5.4,1.25,-20.5,.35);var mnn=0,mnm=['🌙 מנורת לילה בצורת ירח. היא מאירה לאט, כמו ערש.','"ירח, ירח, תשמור עליי," לוחש הילד לפני השינה.'];
      C.items.f2moonlight=function(){C.sfx('pick');C.toast(mnm[mnn++%mnm.length]);};FZ('nurs_moonlight');
      /* 7. הספרייה: מאוורר תקרה מסתובב */
      var fan=null,fanFast=0;
      grp(7.6,-23.7,0,function(g){
        tmesh(g,new T.CylinderGeometry(.015,.015,.25,5),0x4a3a2a,0,3.07,0);fan=new T.Group();fan.position.set(0,2.93,0);g.add(fan);
        tmesh(fan,new T.CylinderGeometry(.08,.08,.06,10),0xb8923a,0,0,0);
        for(var i=0;i<4;i++){var bl=tmesh(fan,new T.BoxGeometry(.5,.012,.1),0x6a4524,0,0,0);bl.position.set(Math.cos(i*PI/2)*.34,0,Math.sin(i*PI/2)*.34);bl.rotation.y=-i*PI/2;}
      });
      anims.push(function(t){if(fan&&act(3.4,11.8,-26.2,-21.2))fan.rotation.y=t*(fanFast?5:1.6);});
      C.mkHit('f2fan',7.6,2.85,-23.7,.5);var fnn=['🌀 מאוורר תקרה. הלחיצה שינתה את המהירות.','🌬️ הספרייה מתאווררת בנעימות.'];
      C.items.f2fan=function(){fanFast=fanFast?0:1;C.sfx('pick');C.toast(fanFast?fnn[0]:fnn[1]);};FZ('lib_fan');
      /* 8. המרפסת: ינשוף על עמוד, מסובב את הראש */
      var owlH=null;
      grp(-4.4,-33.45,0,function(g){
        C.lc(g,.03,.035,1.0,WD,0,.5,0);C.lm(g,.14,.03,.14,WD,0,1.0,0);
      });
      var ow=C.animal('owl');ow.g.position.set(-4.4,1.02+Y0,-33.45);ow.g.rotation.y=.1;ow.g.scale.set(.8,.8,.8);owlH=ow.g.children[2];
      anims.push(function(t){if(owlH&&act(-11.8,-3.4,-33.8,-30.2))owlH.rotation.y=Math.sin(t*.6)*1.1;});
      C.mkHit('f2owl',-4.4,1.25,-33.4,.35);var owm=['🦉 ינשוף על עמוד המרפסת. הוא מסובב את הראש ובוחן אתכם.','"וּוּ-וּוּ". הינשוף יודע איפה כל החידות, אבל לא אומר.'];var owc=0;
      C.items.f2owl=function(){C.sfx('pick');C.toast(owm[owc++%owm.length]);};FZ('balc_owl');
      /* 9. האמבטיה: מדף נרות ריחניים */
      var bFl=[];
      grp(-9.6,-25.54,0,function(g){
        C.lm(g,.7,.03,.14,WD,0,1.5,.07);C.lm(g,.04,.12,.1,WD,-.28,1.43,.06);C.lm(g,.04,.12,.1,WD,.28,1.43,.06);
        [[0xe8d8a8,-.22],[0xc8a0d8,0],[0xa8d8c0,.22]].forEach(function(j){C.lc(g,.055,.055,.09,j[0],j[1],1.56,.08);var f=tmesh(g,new T.SphereGeometry(1,6,5),0xffc24a,j[1],1.64,.08);f.scale.set(.012,.026,.012);bFl.push(f);});
      });
      C.mkHit('f2candleshelf',-9.6,1.58,-25.4,.4);var cs=['🕯️ שלושה נרות ריחניים: וניל, לבנדר ונענע. האמבטיה מריחה כמו ספא.','"אל תשאירו נר דולק כשיוצאים", כתבה סבתא בפתק קטן.'],csn=0;
      C.items.f2candleshelf=function(){C.sfx('pick');C.toast(cs[csn++%cs.length]);};FZ('bath_candles');
      anims.push(function(t){var q=Math.sin(t*12)*.1+Math.sin(t*19)*.07;
        if(act(-11.8,-3.4,-21.6,-16.2))for(var i=0;i<sFl.length;i++)sFl[i].scale.y=.03*(1+q*(i?1:-1));
        if(act(-11.8,-3.4,-25.6,-22))for(i=0;i<bFl.length;i++)bFl[i].scale.y=.026*(1+q*(i%2?1:-1));});
    });
    C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});
    C.feat.push&&C.feat.push('mgf2_objects');
  })();}catch(e){try{console.error('wing_mg_floor2 objects',e);}catch(_){}}
});
