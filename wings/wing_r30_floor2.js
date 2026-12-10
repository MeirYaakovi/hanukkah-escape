addWing('r30_floor2',function(C){
  /* ריצה 27: קומה שנייה. שני משחקי חדר חדשים (CASTLE.r30force=true כופה) וארבעה חפצים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r30_floor2 '+k,e);}catch(x){}}
  function F(k,room){C.feat['floor2_r30_'+k]=room;C.feats=C.feats||[];C.feats.push('r30:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.userData.r30=1;o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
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
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.fin=function(f,ms){if(g.fast)f();else g.later(f,ms);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r30force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR30=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r30games=C.r30games||{})[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר האמבטיה: "מילוי האמבט" - מגיעים לכמות המים המדויקת בעזרת כפתורי הוספה והוצאה */
  try{variant('f2_bath','fillbath',function(box,g){
    head(box,'🛁 מילוי האמבט','הגיעו בדיוק לכמות המים שבמטרה. אפשר להוסיף או להוציא. אם עוברים 40 האמבט גולש ומתחילים מחדש. שלושה סבבים.');
    var OPS=[3,5,7,-2],n=0,cur=0,target=0,bs=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var tg=el('div','text-align:center;font-size:26px;font-weight:bold;color:#ffe9b0;margin:6px 0;direction:ltr',null,box);
    var lv=el('div','text-align:center;font-size:30px;font-weight:bold;color:#7fd0ff;margin:4px 0;direction:ltr',null,box);
    var row=el('div','display:flex;gap:8px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    function path(from,to){var q=[from],pr={},i=0;pr[from]=-999;while(i<q.length){var s=q[i++];if(s===to)break;OPS.forEach(function(o){var t=s+o;if(t>=0&&t<=40&&pr[t]===undefined){pr[t]=s;q.push(t);}});}
      var p=[],s=to;if(pr[to]===undefined)return null;while(s!==from){var f=pr[s];p.unshift(s-f);s=f;}return p;}
    function show(){lv.textContent='💧 '+cur+' / 40';}
    function round(){cur=0;do{target=8+Math.floor(Math.random()*24);}while((path(0,target)||[]).length<3);tg.textContent='🎯 '+target;info.textContent='סבב '+(n+1)+' מתוך 3';show();}
    OPS.forEach(function(o,i){var b=el('button',BTN+'width:72px;height:60px;font-size:22px',(o>0?'+':'−')+Math.abs(o),row);bs.push(b);
      b.onclick=function(){if(g.dead)return;cur+=o;if(cur<0)cur=0;C.sfx('pick');snd(300+cur*12,0,.06);show();
        if(cur>40){C.sfx('bad');info.textContent='האמבט גלש. מתחילים מחדש.';cur=0;g.later(show,200);}
        else if(cur===target){n++;snd(500+n*150,0,.12);if(n>=3){C.sfx('ok');g.fin(function(){g.win('האמבט מלא בדיוק. התריס נפתח.');},300);}else g.fin(round,350);}};});
    round();
    g.solve=function(){g.fast=true;for(var r=0;r<3;r++){var p=path(cur,target);if(!p)return;p.forEach(function(o){bs[OPS.indexOf(o)].click();});}};
  });}catch(e){ERR('fillbath',e);}
  /* חדר המשחקים: "הדליקו את הנר המהבהב" - מקישים על הנר שנדלק לרגע */
  try{variant('f2_games','flickercandle',function(box,g){
    head(box,'🕯️ הנר המהבהב','נר אחד מהבהב לרגע ואז עובר למקום אחר. הקישו עליו מהר. הדליקו שמונה נרות כמו שמונת ימי החג.');
    var hit=0,act=-1,cells=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,76px);gap:8px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    function next(){if(g.dead)return;if(act>=0){cells[act].textContent='🕯️';cells[act].style.background='rgba(255,255,255,.1)';}
      var k;do{k=Math.floor(Math.random()*9);}while(k===act);act=k;cells[k].textContent='🔥';cells[k].style.background='rgba(255,170,60,.4)';
      info.textContent='נרות דלוקים: '+hit+' מתוך 8';g.later(function(){if(!g.dead&&act===k)next();},1300);}
    for(var i=0;i<9;i++)(function(i){var b=el('button',BTN+'width:76px;height:64px;font-size:30px','🕯️',grid);cells.push(b);
      b.onclick=function(){if(g.dead)return;if(i===act){hit++;C.sfx('pick');snd(400+hit*70,0,.08);cells[i].textContent='✨';act=-1;
          if(hit>=8){C.sfx('ok');info.textContent='כל שמונת הנרות דלוקים';g.fin(function(){g.win('כל הנרות דלוקים. הארגז נפתח.');},300);}else g.fin(next,250);}
        else{C.sfx('bad');}};})(i);
    next();
    g.solve=function(){g.fast=true;for(var r=0;r<8&&!g.won;r++){if(act>=0)cells[act].click();}};
  });}catch(e){ERR('flickercandle',e);}

  /* ===== חפצים ===== */
  /* האמבטיה: משקל אמבט עם מחוג */
  try{var o1=gp(-7.6,0,-22.5,0),nd=new T.Group(),ws=0;
    ad(o1,gB,sm(0xe8e8e0,.4,.1),.5,.04,.4,0,.02,0);ad(o1,gB,sm(0x303840,.5),.42,.005,.32,0,.045,0);
    nd.position.set(0,.052,0);o1.add(nd);ad(nd,gB,sm(0xc02020,.5),.008,.004,.1,0,0,-.05);ad(o1,gC,sm(0x303030,.5),.012,.005,.012,0,.05,0);
    [-1,0,1].forEach(function(i){ad(o1,gB,sm(0xf0f0f0,.6),.003,.003,.02,i*.1,.05,.12);});
    anims.push(function(t){ws=Math.max(0,ws-.01);nd.rotation.y=Math.sin(t*.7)*.08+Math.sin(t*14)*ws*.18+ws*.5;});
    item('f30_scale',-7.6,.15,-22.5,.5,['משקל אמבט ⚖️. המחוג רועד: "אל תעמדו, יש עוד סופגניות".','עלית עליו. המחוג קפץ לסוף הסקאלה ונשאר שם בהלם.','המשקל מראה מספר. המשקל, לצערנו, אינו יודע לשקר.'],function(){ws=3;snd(220,330,.1,'square');});
    F('scale','f2_bath');}catch(e){ERR('scale',e);}
  /* הסדנה: בובת חייט עם סרט מידה מתנופף */
  try{var o2=gp(-5.2,0,-29.2,PI/2),tp=new T.Group(),ms=0;
    ad(o2,gC,sm(0x2a2a30,.5,.4),.18,.02,.18,0,.01,0);ad(o2,gC,sm(0x3a2a20,.7),.02,.9,.02,0,.45,0);
    ad(o2,gS,sm(0xd8c8a0,.9),.15,.22,.1,0,1.1,0);ad(o2,gC,sm(0xd8c8a0,.9),.04,.07,.04,0,1.36,0);ad(o2,gS,sm(0x5a2a2a,.8),.035,.035,.035,0,1.44,0);
    tp.position.set(0,1.28,.02);o2.add(tp);ad(tp,gB,sm(0xf4e060,.7),.28,.012,.002,0,0,.1);ad(tp,gB,sm(0xf4e060,.7),.01,.4,.002,.12,-.2,.1);
    anims.push(function(t){ms=Math.max(0,ms-.01);tp.rotation.z=Math.sin(t*1.3)*.04+Math.sin(t*10)*ms*.1;tp.rotation.y=Math.sin(t*.9)*.15;});
    item('f30_mannequin',-5.2,1.0,-29.2,.55,['בובת חייט 🧵. סרט המידה על הצוואר מתנופף.','המידות שלה לא משתנות. זה היתרון שלה על לקוחות.','חצי חליפה עדיין תפוסה בסיכות. החייט יחזור, כנראה.'],function(){ms=3;snd(700,500,.08,'triangle');});
    F('mannequin','f2_work');}catch(e){ERR('mannequin',e);}
  /* הספרייה: ינשוף על מדף, מסובב ראש ומצמץ */
  try{var o3=gp(11.3,0,-22.0,-PI/2),oh=new T.Group(),os=0,ol=[];
    ad(o3,gB,sm(0x5a3820,.8),.5,.04,.3,0,1.9,0);ad(o3,gS,sm(0x8a6a48,.9),.1,.14,.08,0,2.05,0);
    oh.position.set(0,2.2,.0);o3.add(oh);ad(oh,gS,sm(0x8a6a48,.9),.08,.07,.07,0,0,0);
    [-1,1].forEach(function(s){ad(oh,gS,sm(0xf0e8c0,.5),.026,.026,.01,s*.03,.01,.065);ol.push(ad(oh,gS,sm(0x8a6a48,.9),.028,.02,.012,s*.03,.01,.07));ad(oh,gB,sm(0x6a4a30,.9),.015,.03,.015,s*.05,.07,0);});
    ad(oh,gB,sm(0xe0a030,.5),.01,.014,.014,0,-.01,.075);
    anims.push(function(t){os=Math.max(0,os-.01);var u=(t*.2)%1;oh.rotation.y=(u<.15?Math.sin(u/.15*PI)*1.2:0)+os*Math.sin(t*20)*.3;var bl=(t%3.3)<.12||os>0?.1:1;ol.forEach(function(e){e.scale.y=.02*bl+(bl<1?.002:0);});});
    item('f30_owl',11.3,2.1,-22.0,.5,['ינשוף על מדף 🦉. הוא מסובב ראש ובוחן אותך.','"הוּ, הוּ". הוא מתכוון: "תחזיר ספרים בזמן".','הוא ישב כאן מאז נבנתה הספרייה. מכיר את כל הסודות, לא מדבר.'],function(){os=3;snd(330,260,.12,'sine');});
    F('owl','f2_lib');}catch(e){ERR('owl',e);}
  /* חדר הילדים: סוס נדנדה */
  try{var o4=gp(7.0,0,-19.6,0),hr=new T.Group(),hs=0;
    hr.position.set(0,0,0);o4.add(hr);var br=sm(0x8a5a30,.8);
    [-.1,.1].forEach(function(x){ad(hr,gB,sm(0x6a4020,.8),.025,.03,.7,x,.03,0);});
    ad(hr,gB,br,.14,.2,.4,0,.35,0);ad(hr,gB,br,.1,.2,.1,0,.52,.22).rotation.x=-.5;ad(hr,gS,br,.07,.08,.12,0,.62,.3);
    ad(hr,gB,sm(0x2a1a10,.8),.02,.14,.04,0,.55,.15);ad(hr,gB,sm(0xc02828,.8),.16,.03,.2,0,.46,-.02);ad(hr,gB,sm(0x2a1a10,.8),.03,.1,.03,0,.36,-.24);
    [-1,1].forEach(function(s){ad(hr,gS,sm(0x101010,.4),.01,.01,.01,s*.04,.65,.38);ad(hr,gB,br,.025,.14,.025,s*.06,.14,.1);ad(hr,gB,br,.025,.14,.025,s*.06,.14,-.1);});
    anims.push(function(t){hs=Math.max(0,hs-.008);hr.rotation.x=Math.sin(t*1.4)*(.05+hs*.12);});
    item('f30_horse',7.0,.4,-19.6,.5,['סוס נדנדה 🐴. הוא מנהל קרב קטן נגד הכוח המשיכה.','ילד קטן רכב עליו אל קרב המכבים הדמיוני.','הוא נדנד קדימה ואחורה, ועוד לא התעייף.'],function(){hs=3;snd(400,350,.1,'triangle');});
    F('horse','f2_nurs');}catch(e){ERR('horse',e);}
  /* גלריית האבות: חתול ישן נושם על שטיח */
  try{var o5=gp(1.6,0,-29.7,0),ct=new T.Group(),cs=0;
    ad(o5,gC,sm(0x7a3a3a,.95),.4,.012,.4,0,.006,0);
    ct.position.set(0,.09,0);o5.add(ct);var fur=sm(0xc08a50,.95);
    ad(ct,gS,fur,.14,.08,.2,0,0,0);ad(ct,gS,fur,.07,.06,.06,0,.0,.17);ad(ct,gB,fur,.02,.03,.02,-.035,.05,.17);ad(ct,gB,fur,.02,.03,.02,.035,.05,.17);
    ad(ct,gB,fur,.025,.02,.18,.1,-.03,-.1).rotation.y=.6;
    anims.push(function(t){cs=Math.max(0,cs-.01);var b=1+Math.sin(t*1.8)*.04+cs*Math.sin(t*25)*.05;ct.scale.set(1,b,1);});
    item('f30_cat',1.6,.15,-29.7,.4,['חתול ישן על שטיח 🐈. הוא נושם לאט ולא מתרגש מדבר.','פרפר ירד על אפו. הוא רק זז באוזן.','"מיאו". זה הכול. ככה הוא מקבל אורחים.'],function(){cs=3;snd(700,500,.1,'sine');});
    F('cat','f2_hall');}catch(e){ERR('cat',e);}
});
