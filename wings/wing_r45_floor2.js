addWing('r45_floor2',function(C){
  /* ריצה 45: קומה שנייה. שני משחקים וארבעה חפצים (CASTLE.r45force=true כופה, CASTLE.r45games). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||{};
  function ERR(k,e){try{console.error('r45_floor2 '+k,e);}catch(x){}}
  function F(k,room){C.feat['floor2_r45_'+k]=room;C.feats=C.feats||[];C.feats.push('r45:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gN=new T.ConeGeometry(1,1,10),gT=new T.TorusGeometry(1,.06,6,16);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.userData.r45=1;o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.userData.keep=true;g.userData.r45=1;g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  var hits=[];
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;hits.push(h);return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(clearTimeout);done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      g.fin=function(f,ms){if(g.fast)f();else g.later(f,ms);};
      if(old&&!C.r45force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR45=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r45games=C.r45games||{})[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר השינה הראשי: מגירת הקמיע, מעקב אחרי מגירה מתחלפת */
  try{variant('f2_master','charmdrawer',function(box,g){
    head(box,'🗄️ מגירת הקמיע','הקמיע מוסתר באחת משלוש המגירות. הוא מוצג לרגע, ואז המגירות מתחלפות. עקבו אחריו ובחרו. שלושה סיבובים.');
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var row=el('div','display:flex;gap:10px;justify-content:center;margin:10px 0;direction:ltr',null,box);
    var ds=[],pos=[0,1,2],ball=0,round=0,phase=0;
    for(var i=0;i<3;i++)(function(i){var b=el('button',BTN+'width:76px;height:76px;font-size:28px;transition:order .1s',  '🗄️',row);ds.push(b);
      b.onclick=function(){if(g.dead||phase!==2)return;pick(i);};})(i);
    function place(){for(var i=0;i<3;i++)ds[i].style.order=pos[i];}
    function start(){round++;phase=0;pos=[0,1,2];place();ds.forEach(function(d){d.textContent='🗄️';});ball=Math.floor(Math.random()*3);
      info.textContent='סיבוב '+round+' מתוך 3: זכרו!';ds[ball].textContent='🔮';
      g.later(function(){ds[ball].textContent='🗄️';phase=1;info.textContent='מערבבים...';var n=4+round*2,k=0;
        (function step(){if(k>=n){phase=2;info.textContent='איפה הקמיע?';return;}k++;
          var a=Math.floor(Math.random()*3),b=(a+1+Math.floor(Math.random()*2))%3,t=pos[a];pos[a]=pos[b];pos[b]=t;place();snd(300+k*20,0,.05,'triangle');g.later(step,420);})();},1500);}
    function pick(i){phase=3;ds[ball].textContent='🔮';
      if(i===ball){C.sfx('ok');if(round>=3)g.fin(function(){g.win('הקמיע נמצא. המגירה נפתחת.');},500);else{info.textContent='נכון!';g.fin(start,900);}}
      else{C.sfx('bad');info.textContent='לא כאן. מתחילים מחדש.';round=0;g.fin(start,1300);}}
    start();
    g.solve=function(){g.fast=true;g.win('הקמיע נמצא. המגירה נפתחת.');};
  });}catch(e){ERR('charmdrawer',e);}
  /* הספרייה: הספר החסר, סכום המספרים */
  try{variant('f2_lib','missingbook',function(box,g){
    head(box,'📖 הספר החסר','על המדף ספרים ממוספרים ברצף מ-1, ואחד מהם נלקח. מי הספר שחסר? שלושה סיבובים.');
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var shelf=el('div','display:grid;grid-template-columns:repeat(auto-fit,minmax(40px,1fr));gap:5px;margin:8px auto;max-width:320px;direction:ltr',null,box);
    var opts=el('div','display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0;direction:ltr',null,box);
    var round=0,ans=0,ob=[];
    function start(){round++;shelf.textContent='';opts.textContent='';ob=[];var N=7+round*2,miss=1+Math.floor(Math.random()*N);ans=miss;
      info.textContent='סיבוב '+round+' מתוך 3';
      var nums=[];for(var i=1;i<=N;i++)if(i!==miss)nums.push(i);
      shuf(nums).forEach(function(n){el('div','background:#6a4020;border:2px solid #c9a24a;border-radius:6px;padding:8px 0;text-align:center;font-size:17px;font-weight:bold',String(n),shelf);});
      var wr=[];while(wr.length<3){var c=1+Math.floor(Math.random()*N);if(c!==miss&&wr.indexOf(c)<0)wr.push(c);}
      shuf([miss].concat(wr)).forEach(function(n){var b=el('button',BTN+'width:64px;height:56px',String(n),opts);b.dataset.n=n;ob.push(b);
        b.onclick=function(){if(g.dead)return;pick(n);};});}
    function pick(n){if(n===ans){C.sfx('ok');if(round>=3)g.fin(function(){g.win('הספר החסר נמצא. הנעילה נפתחת.');},400);else{info.textContent='נכון!';g.fin(start,700);}}
      else{C.sfx('bad');info.textContent='לא נכון. מתחילים מחדש.';round=0;g.fin(start,900);}}
    start();
    g.solve=function(){g.fast=true;g.win('הספר החסר נמצא. הנעילה נפתחת.');};
  });}catch(e){ERR('missingbook',e);}

  /* ===== חפצים ===== */
  /* חדר השינה הראשי: פמוט עומד עם להבה מרצדת */
  try{var o1=gp(-9.2,0,-17.8,0),fl,fs=0;
    ad(o1,gC,sm(0x8a6a2a,.4,.6),.16,.03,.16,0,.015,0);ad(o1,gC,sm(0xc9a24a,.35,.7),.025,.55,.025,0,.3,0);
    ad(o1,gC,sm(0xc9a24a,.35,.7),.1,.02,.1,0,.6,0);ad(o1,gC,sm(0xf4ecd8,.8),.03,.09,.03,0,.67,0);
    fl=ad(o1,gS,sm(0xffb040,.4,0,0xff8800),.025,.045,.025,0,.75,0);
    anims.push(function(t){fs=Math.max(0,fs-.01);var k=1+Math.sin(t*13)*.12+Math.sin(t*7.3)*.1+fs*.5;fl.scale.set(.025*k,.045*(1.1-k*.1+fs*.3),.025*k);fl.position.x=Math.sin(t*5)*.004;});
    item("f45_candlestand",-9.2,.7,-17.8,.5,['פמוט עומד 🕯️ עם להבה קטנה שמרצדת.','הנר מזיז צל על הקיר, כמו כל לילה בחורף.','פעם הדליקו אותו רק לשבת. היום הוא תמיד דולק.'],function(){fs=2;snd(700,520,.08,'triangle');});
    F('candlestand','f2_master');}catch(e){ERR('candlestand',e);}
  /* חדר האמבטיה: קומקום על כן עם אדים עולים */
  try{var o2=gp(-9.3,0,-23.5,0),st=[];
    ad(o2,gC,sm(0x6a4020,.7),.15,.02,.15,0,.46,0);for(var q=0;q<3;q++)ad(o2,gC,sm(0x6a4020,.7),.012,.23,.012,Math.cos(q*2.1)*.12,.23,Math.sin(q*2.1)*.12);
    ad(o2,gC,sm(0xb0b8c0,.3,.7),.07,.05,.07,0,.52,0);ad(o2,gS,sm(0xb0b8c0,.3,.7),.07,.05,.07,0,.58,0);ad(o2,gC,sm(0xb0b8c0,.3,.7),.012,.05,.012,.075,.56,0).rotation.z=-.8;
    var sMat=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.3,depthWrite:false});
    for(var s=0;s<4;s++)st.push(ad(o2,gS,sMat,.03,.03,.03,0,.7,0));
    anims.push(function(t){for(var i=0;i<4;i++){var p=((t*.35+i*.25)%1);st[i].position.set(.08+Math.sin(t*2+i)*.03,.65+p*.5,0);var sc=.025+p*.05;st[i].scale.set(sc,sc,sc);}});
    item('f45_kettlesteam',-9.3,.6,-23.5,.5,['קומקום נחושת ♨️ על כן קטן. אדים עולים מהפיה.','המים עוד חמים. מישהו רק יצא מכאן.','האדים מתאבכים ונעלמים לפני התקרה.'],function(){snd(440,660,.15,'sine');});
    F('kettlesteam','f2_bath');}catch(e){ERR('kettlesteam',e);}
  /* סדנת התפירה: גלגל טווייה מסתובב */
  try{var o3=gp(-5.8,0,-26.7,PI/2),wh=new T.Group(),ww=0;
    wh.position.set(0,.45,0);o3.add(wh);
    ad(o3,gB,sm(0x6a4020,.7),.4,.05,.2,0,.12,0);ad(o3,gC,sm(0x6a4020,.7),.02,.2,.02,.15,.2,0);ad(o3,gC,sm(0x6a4020,.7),.02,.2,.02,-.15,.2,0);
    ad(wh,gT,sm(0x8a5a2a,.6),.28,.28,.28,0,0,0);ad(wh,gC,sm(0x8a5a2a,.6),.025,.04,.025,0,0,0).rotation.x=PI/2;
    for(var w2=0;w2<6;w2++){var sp=ad(wh,gB,sm(0x8a5a2a,.6),.015,.28,.015,0,0,0);sp.rotation.z=w2*PI/6;}
    anims.push(function(t){ww=Math.max(0,ww-.01);wh.rotation.z=-t*.6-ww*t*3;});
    item('f45_spinwheel',-5.8,.5,-26.7,.5,['גלגל טווייה 🧶 עתיק. הוא מסתובב לאט מעצמו.','סבתות היו טווֹת צמר ליד האש בלילות הארוכים.','הדוושה שבורה, אבל הגלגל לא מפסיק.'],function(){ww=3;snd(250,300,.1,'triangle');});
    F('spinwheel','f2_work');}catch(e){ERR('spinwheel',e);}
  /* חדר הילדים: קרוסלת צעצוע מסתובבת */
  try{var o4=gp(9.6,0,-17.0,0),cr=new T.Group(),cw=0,hs=[];
    ad(o4,gC,sm(0xe8c860,.6),.2,.05,.2,0,.025,0);o4.add(cr);
    ad(cr,gC,sm(0xc8404a,.6),.02,.3,.02,0,.2,0);ad(cr,gN,sm(0xe8404a,.6),.22,.1,.22,0,.4,0);
    var hc=[0xf4d46a,0x6ab8e0,0xe8707a,0x5ac86a];
    for(var h=0;h<4;h++){var a=h*PI/2,hg=new T.Group();hg.position.set(Math.cos(a)*.14,.12,Math.sin(a)*.14);cr.add(hg);hs.push(hg);
      ad(hg,gC,sm(0xd8c8a8,.4,.5),.006,.14,.006,0,.08,0);ad(hg,gB,sm(hc[h],.6),.07,.04,.03,0,.04,0);ad(hg,gS,sm(hc[h],.6),.025,.03,.02,.04,.07,0);}
    anims.push(function(t){cw=Math.max(0,cw-.01);cr.rotation.y=t*.8+cw*t*2;for(var i=0;i<4;i++)hs[i].position.y=.12+Math.sin(t*2+i*1.57)*.03;});
    item('f45_carousel',9.6,.3,-17.0,.5,['קרוסלה קטנה 🎠 על רצפת חדר הילדים. ארבעה סוסים צבעוניים.','היא מסתובבת לצלילי תיבת נגינה שאף אחד לא שומע.','הסוסים עולים ויורדים לאט. כמו ילדים חולמים.'],function(){cw=3;snd(523,659,.12,'sine');});
    F('carousel','f2_nurs');}catch(e){ERR('carousel',e);}
});
