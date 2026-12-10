addWing('r49_floor2',function(C){
  /* ריצה 49: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r49force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r49_'+k]=room;C.feats.push('r49:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  var glassM=new T.MeshStandardMaterial({color:0x9ad0e8,roughness:.1,transparent:true,opacity:.28,depthWrite:false});
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  var hits=[];
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;hits.push(h);return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r49force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR49=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r49games=C.r49games||{};C.r49games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* ספרייה: "כרטיסי הקטלוג" - מסדרים חמישה כרטיסים לפי רמזים, לחיצה על שני כרטיסים מחליפה ביניהם */
  variant('f2_lib','catalog',function(box,g){
    head(box,'🗂️ כרטיסי הקטלוג','הספרנית פיזרה את כרטיסי הקטלוג. סדרו אותם משמאל לימין לפי הרמזים. לחצו על שני כרטיסים כדי להחליף ביניהם.');
    var E=['🔴','🟠','🟢','🔵','🟣'],tg=shuf([0,1,2,3,4]),ord,sel=-1,bs=[],cl=[];
    for(var i=0;i<4;i++)cl.push(E[tg[i]]+' נמצא משמאל ל־'+E[tg[i+1]]);
    cl=shuf(cl);
    function same(a,b){for(var i=0;i<5;i++)if(a[i]!==b[i])return false;return true;}
    do{ord=shuf([0,1,2,3,4]);}while(same(ord,tg));
    var cw=el('div','background:rgba(255,255,255,.08);border-radius:10px;padding:8px 10px;margin:6px auto;max-width:320px;font-size:15px;line-height:1.7;text-align:center',null,box);
    for(var q=0;q<cl.length;q++)el('div','',cl[q],cw);
    var grid=el('div','display:grid;grid-template-columns:repeat(5,1fr);gap:6px;max-width:320px;margin:10px auto;direction:ltr',null,box);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff','',box);
    function paint(){for(var i=0;i<5;i++){bs[i].textContent=E[ord[i]];bs[i].style.borderColor=(sel===i)?'#ffe9b0':'rgba(255,255,255,.25)';bs[i].style.background=(sel===i)?'rgba(255,233,176,.3)':'rgba(255,255,255,.1)';}}
    for(var i=0;i<5;i++)(function(i){var b=el('button',BTN+'height:56px;font-size:26px','',grid);bs.push(b);
      b.onclick=function(){if(g.dead)return;if(sel<0){sel=i;C.sfx('pick');paint();return;}
        if(sel===i){sel=-1;paint();return;}
        var t=ord[sel];ord[sel]=ord[i];ord[i]=t;sel=-1;snd(380+ord[i]*60,0,.06,'triangle');paint();
        if(same(ord,tg)){C.sfx('ok');info.textContent='הקטלוג מסודר.';g.later(function(){g.win('סידרתם את כרטיסי הקטלוג.');},350);}};})(i);
    paint();
    g.solve=function(){for(var p=0;p<5&&!g.dead;p++){if(ord[p]===tg[p])continue;var j=ord.indexOf(tg[p]);bs[p].click();bs[j].click();}};
  });
  /* חדר השינה: "ספירת כבשים" - סופרים רק כבשים (לא עיזים) שקופצות מעל הגדר */
  variant('f2_master','sheepcount',function(box,g){
    head(box,'🐑 ספירת כבשים','כדי להירדם סופרים כבשים. שימו לב: ספרו רק 🐑 ולא 🐐 שמתחזות. שלושה סבבים.');
    var round=0,cnt=0,phase='',tok=0,fast=false;
    var stage=el('div','height:96px;display:flex;align-items:center;justify-content:center;font-size:64px;background:rgba(20,30,70,.5);border-radius:14px;margin:8px auto;max-width:300px;overflow:hidden',null,box);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff','',box);
    var row=el('div','display:flex;gap:8px;justify-content:center;margin:8px 0;direction:ltr',null,box),ab=[];
    function startRound(){if(g.dead)return;phase='show';var my=++tok;cnt=0;row.style.display='none';info.textContent='סבב '+(round+1)+' מתוך 3: סופרים כבשים...';
      var n=ri(4,7)+round,seq=[];for(var i=0;i<n;i++)seq.push(Math.random()<.7?'🐑':'🐐');
      for(var i=0;i<n;i++)if(seq[i]==='🐑')cnt++;
      if(cnt<2){seq[0]='🐑';seq[1]='🐑';cnt=0;for(var i=0;i<n;i++)if(seq[i]==='🐑')cnt++;}
      var k=0;(function step(){if(g.dead||tok!==my)return;if(k>=seq.length){stage.textContent='💤';showAnswer(my);return;}
        stage.textContent=seq[k];stage.style.transform='translateX(-30px)';stage.style.opacity='1';stage.style.transition='none';
        g.later(function(){stage.style.transition='transform .35s';stage.style.transform='translateX(30px)';},30);
        g.later(function(){stage.textContent='';},520);k++;g.later(step,700);})();}
    function showAnswer(my){if(g.dead||tok!==my)return;phase='ans';info.textContent='כמה כבשים 🐑 עברו?';row.style.display='flex';row.textContent='';ab=[];
      var opts=[cnt],d=[-2,-1,1,2,3];d=shuf(d);for(var i=0;i<d.length&&opts.length<4;i++){var v=cnt+d[i];if(v>=0)opts.push(v);}
      opts=shuf(opts);
      for(var i=0;i<opts.length;i++)(function(v){var b=el('button',BTN+'width:56px;height:56px;font-size:22px;font-weight:bold',String(v),row);b.dataset.v=v;ab.push(b);
        b.onclick=function(){if(g.dead||phase!=='ans')return;
          if(v===cnt){phase='';C.sfx('ok');round++;if(round>=3){info.textContent='נרדמתם בשלום.';g.later(function(){g.win('ספרתם את כל הכבשים.');},350);return;}
            info.textContent='נכון. סבב הבא...';if(fast)startRound();else g.later(startRound,800);}
          else{phase='';C.sfx('bad');info.textContent='טעות. מתחילים את הסבב מחדש.';row.style.display='none';if(fast)startRound();else g.later(startRound,900);}};})(opts[i]);}
    g.later(startRound,500);
    g.solve=function(){fast=true;for(var n=0;n<6&&!g.dead;n++){if(phase==='show'){tok++;showAnswer(tok);}
      if(phase==='ans'){for(var i=0;i<ab.length;i++)if(+ab[i].dataset.v===cnt){ab[i].click();break;}}else if(!phase&&!g.dead&&round<3){startRound();}}};
  });

  /* ===== חפצים ===== */
  var CH=3.2,strM=sm(0x3a2a18,.6);
  /* חדר השינה: שמרת חלומות */
  try{var d1=gp(-6.2,0,-17.8,0),dg=new T.Group(),dv=0,fth=[];
    ad(d1,gC,strM,.004,.4,.004,0,CH-.2,0);d1.add(dg);dg.position.set(0,CH-.52,0);
    var ringM=sm(0xc8a060,.7);var rg=ad(dg,new T.TorusGeometry(1,.06,6,16),ringM,.14,.14,.14,0,0,0);
    ad(dg,new T.TorusGeometry(1,.05,6,12),sm(0xf0e8d0,.9),.07,.07,.07,0,0,.002);
    for(var f=0;f<3;f++){var fx=(f-1)*.07;ad(dg,gC,strM,.002,.22,.002,fx,-.25,0);
      var fg=new T.Group();fg.position.set(fx,-.38,0);dg.add(fg);ad(fg,gS,sm([0xe8e0f0,0x9ad0e8,0xe8a0c0][f],.9),.025,.07,.012,0,-.03,0);fth.push(fg);}
    anims.push(function(t){dv=Math.max(0,dv-.01);dg.rotation.y=Math.sin(t*.6)*.5+dv*Math.sin(t*8)*.5;for(var i=0;i<3;i++)fth[i].rotation.z=Math.sin(t*1.8+i*1.3)*(.15+dv*.3);});
    item('f49_dreamcatcher',-6.2,2.4,-17.8,.7,['שומר חלומות תלוי מהתקרה 🪶. שלוש נוצות מתנדנדות.','החלומות הרעים נתקעים ברשת, והטובים יורדים לאורך הנוצות.','הנוצות מתנדנדות, כאילו נשבה רוח קטנה.'],function(){dv=1;snd(660,880,.1,'sine');});
    F('dreamcatcher','f2_master');}catch(e){}
  /* חדר האמבטיה: בועות סבון מרחפות */
  try{var b1=gp(-5.6,0,-24.0,0),bb=[],bv=0,bm=new T.MeshStandardMaterial({color:0xc8e8ff,roughness:.05,transparent:true,opacity:.35,depthWrite:false,emissive:0x203040});
    for(var q=0;q<5;q++){var bs2=ad(b1,gS,bm,.07+q*.012,.07+q*.012,.07+q*.012,0,1.6,0);bb.push({m:bs2,ph:q*1.3,x:(q-2)*.14,z:((q*7)%5-2)*.08});}
    anims.push(function(t){bv=Math.max(0,bv-.01);for(var i=0;i<bb.length;i++){var o=bb[i],u=((t*(.12+bv*.25)+o.ph*.2)%1);o.m.position.set(o.x+Math.sin(t*1.3+o.ph)*.07,1.5+u*1.3,o.z+Math.cos(t*1.1+o.ph)*.05);}});
    item('f49_bubbles',-5.6,2.3,-24.0,.8,['בועות סבון מרחפות 🫧. הן עולות לאט אל התקרה.','כל בועה מראה את החדר הפוך, לשנייה אחת.','פוף. עוד בועה נולדה.'],function(){bv=1;snd(900,1200,.06,'sine');});
    F('bubbles','f2_bath');}catch(e){}
  /* המסדרון: חרוזי קריסטל מסתובבים */
  try{var c1=gp(-1.8,0,-26.6,0),cg=new T.Group(),cv=0,pr=[];
    ad(c1,gC,strM,.004,.5,.004,0,CH-.25,0);c1.add(cg);cg.position.set(0,CH-.5,0);
    var cry=new T.MeshStandardMaterial({color:0xd8f0ff,roughness:.05,metalness:.2,transparent:true,opacity:.7,emissive:0x304050});
    ad(cg,gC,sm(0xd4a830,.3,.8),.06,.015,.06,0,0,0);
    for(var u=0;u<6;u++){var an=u*PI/3,ln=.12+(u%2)*.1;ad(cg,gC,strM,.002,ln,.002,Math.cos(an)*.05,-ln/2,Math.sin(an)*.05);
      var pm=ad(cg,gS,cry,.018,.045,.018,Math.cos(an)*.05,-ln-.03,Math.sin(an)*.05);pr.push(pm);}
    anims.push(function(t){cv=Math.max(0,cv-.01);cg.rotation.y=t*(.4+cv*2.5);for(var i=0;i<pr.length;i++)pr[i].rotation.y=t+i;});
    item('f49_crystals',-1.8,2.5,-26.6,.7,['חרוזי קריסטל תלויים 💎. הם מסתובבים לאט ומנצנצים.','אור הנרות נשבר בהם לצבעים קטנים.','סיבוב קטן, והמסדרון כולו נוצץ.'],function(){cv=1;snd(1047,1319,.08,'sine');});
    F('crystals','f2_hall');}catch(e){}
  /* חדר המשחקים: שלושה סביבונים תלויים מסתובבים */
  try{var s1=gp(5.0,0,-32.3,0),sd=[],sv=0,dm=[0xd84a3a,0x3a6ae0,0xe8b830];
    for(var k=0;k<3;k++){var sx=(k-1)*.2,sl=.3+k*.15;ad(s1,gC,strM,.002,sl,.002,sx,CH-sl/2,0);
      var dg2=new T.Group();dg2.position.set(sx,CH-sl-.05,0);s1.add(dg2);
      ad(dg2,gB,sm(dm[k],.5),.07,.07,.07,0,.02,0);var cn=ad(dg2,new T.ConeGeometry(1,1,4),sm(dm[k],.5),.05,.05,.05,0,-.04,0);cn.rotation.x=PI;
      ad(dg2,gC,sm(0x3a2a18,.5),.008,.04,.008,0,.075,0);sd.push(dg2);}
    anims.push(function(t){sv=Math.max(0,sv-.01);for(var i=0;i<3;i++)sd[i].rotation.y=t*(2+i+sv*8)*(i%2?-1:1);});
    item('f49_dreidels',5.0,2.5,-32.3,.8,['שלושה סביבונים תלויים 🪀. כל אחד מסתובב בכיוון אחר.','נס גדול היה פה, והסביבונים עדיין סובבים אותו.','עוד סיבוב אחד, ואולי ייפול על גימל.'],function(){sv=1;snd(520,780,.08,'triangle');});
    F('dreidels','f2_games');}catch(e){}
});
