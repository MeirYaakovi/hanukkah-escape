addWing('r50_floor2',function(C){
  /* ריצה 50: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r50force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r50_'+k]=room;C.feats.push('r50:floor2-'+k);}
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
      if(old&&!C.r50force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR50=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r50games=C.r50games||{};C.r50games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר המשחקים: "גבוה או נמוך" - מנחשים אם הקלף הבא גבוה או נמוך, חמש פעמים ברצף */
  variant('f2_games','hilo',function(box,g){
    head(box,'🃏 גבוה או נמוך','הקלף הבא גבוה או נמוך מהקלף שעל השולחן? נחשו נכון חמש פעמים ברצף. טעות מחזירה את הרצף לאפס.');
    var NEED=5,streak=0,seq=[],idx=0,busy=false;
    var cardCss='width:76px;height:104px;border-radius:10px;background:#fff8e8;color:#222;display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:bold;border:3px solid #c9a24a;';
    var row=el('div','display:flex;gap:14px;justify-content:center;align-items:center;margin:8px 0;direction:ltr',null,box);
    var cur=el('div',cardCss,'',row),nxt=el('div',cardCss+'background:#2a4570;color:#ffe9b0',' ?',row);
    var dots=el('div','text-align:center;font-size:22px;letter-spacing:4px;min-height:28px',null,box);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff','',box);
    var bw=el('div','display:flex;gap:10px;justify-content:center;margin:8px 0;direction:rtl',null,box);
    function deal(){seq=[ri(1,13)];for(var i=0;i<NEED+1;i++){var v;do{v=ri(1,13);}while(v===seq[i]);seq.push(v);}idx=0;}
    function nm(v){return v===1?'A':v===11?'J':v===12?'Q':v===13?'K':String(v);}
    function paint(){cur.textContent=nm(seq[idx]);nxt.textContent=' ?';nxt.style.background='#2a4570';var d='';for(var i=0;i<NEED;i++)d+=i<streak?'🕯️':'▫️';dots.textContent=d;}
    function guess(up){if(g.dead||busy)return;busy=true;var a=seq[idx],b=seq[idx+1];nxt.textContent=nm(b);nxt.style.background='#fff8e8';nxt.style.color='#222';
      var ok=(b>a)===up;
      if(ok){streak++;C.sfx('ok');snd(520+streak*80,0,.08,'triangle');info.textContent='נכון!';
        if(streak>=NEED){paint();g.later(function(){g.win('ניחשתם חמש פעמים ברצף.');},400);return;}
        g.later(function(){idx++;busy=false;nxt.style.color='#ffe9b0';paint();info.textContent='';},650);}
      else{streak=0;C.sfx('bad');info.textContent='טעות. הרצף התאפס.';
        g.later(function(){deal();busy=false;nxt.style.color='#ffe9b0';paint();info.textContent='חפיסה חדשה.';},900);}}
    var bu=el('button',BTN+'width:130px;height:52px;font-size:18px','⬆️ גבוה יותר',bw),bd=el('button',BTN+'width:130px;height:52px;font-size:18px','⬇️ נמוך יותר',bw);
    bu.onclick=function(){guess(true);};bd.onclick=function(){guess(false);};
    deal();paint();
    g.solve=function(){var n=0;while(!g.dead&&n++<30){if(busy){busy=false;nxt.style.color='#ffe9b0';}
      guess(seq[idx+1]>seq[idx]);if(streak>=NEED)return;idx++;busy=false;}};
  });
  /* סדנת התפירה: "רקמת הצלב" - נונוגרם 4x4, צובעים משבצות לפי מספרי השורות והעמודות */
  variant('f2_work','cross',function(box,g){
    head(box,'🧵 רקמת הצלב','המספרים מראים כמה משבצות רצופות לרקום בכל שורה ועמודה. לחצו על משבצת כדי לרקום או למחוק.');
    var N=4,tg,on=[];
    function runs(a){var r=[],c=0;for(var i=0;i<a.length;i++){if(a[i])c++;else if(c){r.push(c);c=0;}}if(c)r.push(c);return r.length?r:[0];}
    function key(a){return runs(a).join(',');}
    function rowOf(m,r){return m.slice(r*N,r*N+N);}
    function colOf(m,c){var o=[];for(var r=0;r<N;r++)o.push(m[r*N+c]);return o;}
    var tries=0;do{tg=[];for(var i=0;i<N*N;i++)tg.push(Math.random()<.55?1:0);tries++;
      var okp=true;for(var q=0;q<N;q++){if(!rowOf(tg,q).some(Boolean)||!colOf(tg,q).some(Boolean))okp=false;}
    }while(!okp&&tries<200);
    for(var i=0;i<N*N;i++)on.push(0);
    var rh=[],ch=[];for(var q=0;q<N;q++){rh.push(key(rowOf(tg,q)));ch.push(key(colOf(tg,q)));}
    var wrap=el('div','display:grid;grid-template-columns:64px repeat(4,50px);gap:4px;justify-content:center;margin:8px auto;direction:ltr;align-items:center',null,box);
    el('div','',' ',wrap);for(var c=0;c<N;c++)el('div','text-align:center;font-size:14px;color:#ffe9b0;line-height:1.1;white-space:pre',ch[c].split(',').join('\n'),wrap);
    var cells=[];
    for(var r=0;r<N;r++){el('div','text-align:right;font-size:14px;color:#ffe9b0;padding-right:6px',rh[r].split(',').join(' '),wrap);
      for(var c=0;c<N;c++)(function(i){var b=el('button',BTN+'width:50px;height:50px;font-size:22px','',wrap);cells.push(b);
        b.onclick=function(){if(g.dead)return;on[i]=on[i]?0:1;b.textContent=on[i]?'✖':'';b.style.background=on[i]?'rgba(255,233,176,.35)':'rgba(255,255,255,.1)';snd(440+i*20,0,.05,'triangle');chk();};})(r*N+c);}
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff','',box);
    function chk(){for(var q=0;q<N;q++){if(key(rowOf(on,q))!==rh[q]||key(colOf(on,q))!==ch[q])return;}
      C.sfx('ok');info.textContent='הרקמה מושלמת.';g.later(function(){g.win('רקמתם את הדוגמה.');},350);}
    g.solve=function(){for(var i=0;i<N*N&&!g.dead;i++)if(on[i]!==tg[i])cells[i].click();};
  });

  /* ===== חפצים ===== */
  var CH=3.2,strM=sm(0x3a2a18,.6),brass=sm(0xc8a040,.35,.7);
  /* חדר המוזיקה: פעמון נחושת תלוי */
  try{var p1=gp(9.0,0,-29.3,0),pg=new T.Group(),pv=0;
    ad(p1,gC,strM,.004,.45,.004,0,CH-.22,0);p1.add(pg);pg.position.set(0,CH-.46,0);
    ad(pg,gC,sm(0x6a4a2a,.7),.07,.03,.07,0,.02,0);
    var bl=ad(pg,new T.SphereGeometry(1,10,6,0,PI*2,0,PI*.62),new T.MeshStandardMaterial({color:0xc88a3a,roughness:.4,metalness:.25,side:T.DoubleSide}),.13,.17,.13,0,-.1,0);
    ad(pg,gC,brass,.14,.012,.14,0,-.2,0);
    var cl=new T.Group();cl.position.set(0,-.12,0);pg.add(cl);ad(cl,gC,strM,.003,.1,.003,0,-.05,0);ad(cl,gS,brass,.025,.025,.025,0,-.11,0);
    anims.push(function(t){pv=Math.max(0,pv-.008);pg.rotation.z=Math.sin(t*2.6)*pv*.35;cl.rotation.z=Math.sin(t*2.6+1.2)*(.1+pv*.9);});
    item('f50_bell',9.0,2.4,-29.3,.7,['פעמון נחושת תלוי 🔔. הלשון שלו מתנדנדת בשקט.','דינג דונג. הצליל מתגלגל בכל החדר.','פעם הפעמון הזה קרא לארוחת הערב.'],function(){pv=1;snd(784,1047,.25,'sine');});
    F('bell','f2_music');}catch(e){}
  /* הספרייה: מאזני ספרנית תלויים */
  try{var q1=gp(7.4,0,-23.6,0),qg=new T.Group(),qv=0,pans=[];
    ad(q1,gC,strM,.004,.5,.004,0,CH-.25,0);q1.add(qg);qg.position.set(0,CH-.5,0);
    ad(qg,gS,brass,.03,.03,.03,0,0,0);ad(qg,gB,brass,.5,.014,.014,0,0,0);
    for(var u=-1;u<=1;u+=2){var pn=new T.Group();pn.position.set(u*.25,0,0);qg.add(pn);
      ad(pn,gC,strM,.002,.18,.002,0,-.09,0);ad(pn,gC,sm(0xd8b860,.35,.7),.07,.01,.07,0,-.19,0);pans.push(pn);}
    ad(qg,gS,sm(0x8a2a2a,.6),.03,.03,.03,.25,-.17,0);
    anims.push(function(t){qv=Math.max(0,qv-.008);var a=Math.sin(t*1.1)*.08+Math.sin(t*5)*qv*.25;qg.rotation.z=a;for(var i=0;i<2;i++)pans[i].rotation.z=-a;});
    item('f50_libra',7.4,2.4,-23.6,.7,['מאזני ספרנית תלויים ⚖️. כף אחת נושאת תפוח אדום.','הספרנית שוקלת בהם ספרים ופתקים.','המאזניים מתנדנדים, וממש לא מתכוונים להתייצב.'],function(){qv=1;snd(660,520,.1,'triangle');});
    F('libra','f2_lib');}catch(e){}
  /* חדר הילדים: ענן גשם תלוי עם טיפות */
  try{var n1=gp(9.8,0,-19.9,0),nv=0,dr=[];
    var cm=sm(0xdfe6f0,.95,0,0x202830);
    ad(n1,gS,cm,.22,.1,.14,0,CH-.5,0);ad(n1,gS,cm,.14,.09,.11,-.18,CH-.55,.02);ad(n1,gS,cm,.15,.09,.11,.18,CH-.55,-.02);
    ad(n1,gC,strM,.004,.3,.004,0,CH-.15,0);
    var dm2=sm(0x6ab0e8,.2,0,0x103050);
    for(var k=0;k<6;k++)dr.push({m:ad(n1,gS,dm2,.014,.03,.014,0,CH-.7,0),x:(k-2.5)*.07,ph:k*.37});
    anims.push(function(t){nv=Math.max(0,nv-.008);for(var i=0;i<6;i++){var o=dr[i],u=(t*(.5+nv*.8)+o.ph)%1;o.m.position.set(o.x,CH-.6-u*.9,((i*3)%4-1.5)*.03);o.m.visible=u<.95;}});
    item('f50_raincloud',9.8,2.3,-19.9,.8,['ענן גשם קטן תלוי 🌧️. טיפות כחולות יורדות ממנו.','ענן שלא מרטיב אף אחד, רק משעשע ילדים.','פתאום מטר קצר, ואז שוב שקט.'],function(){nv=1;snd(1200,900,.05,'sine');});
    F('raincloud','f2_nurs');}catch(e){}
  /* המרפסת: דגל מתנופף על מוט */
  try{var f1=gp(-11.2,0,-32.2,PI/2),fv=0,fl=[];
    ad(f1,gC,sm(0x7a6a58,.5,.4),.02,.8,.02,0,.8,0);ad(f1,gS,brass,.03,.03,.03,0,1.62,0);ad(f1,gC,sm(0x5a5048,.7),.07,.03,.07,0,.03,0);
    var fg2=new T.Group();fg2.position.set(.02,1.45,0);f1.add(fg2);
    for(var k=0;k<4;k++){var seg=new T.Group();seg.position.set(k*.1,0,0);fg2.add(seg);
      ad(seg,gB,sm(k%2?0xf0f0f0:0x2a5aa8,.8,0,0x0a0a10),.1,.22,.008,.05,0,0);fl.push(seg);}
    anims.push(function(t){fv=Math.max(0,fv-.008);for(var i=0;i<4;i++)fl[i].rotation.y=Math.sin(t*3-i*.9)*(.18+fv*.4)*(.4+i*.3);});
    item('f50_flag',-11.2,1.2,-32.2,.7,['דגל כחול-לבן קטן על מוט 🏳️. הרוח מנפנפת אותו.','הדגל מתנופף אל עבר הלילה.','עוד משב רוח, והדגל רוקד.'],function(){fv=1;snd(440,660,.1,'triangle');});
    F('flag','f2_balc');}catch(e){}
});
