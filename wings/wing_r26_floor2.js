addWing('r26_floor2',function(C){
  /* ריצה 24: קומה שנייה. שני משחקי חדר חדשים (CASTLE.r26force=true כופה) וארבעה חפצים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r26_floor2 '+k,e);}catch(x){}}
  function F(k,room){C.feat['floor2_r26_'+k]=room;C.feats=C.feats||[];C.feats.push('r26:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.userData.r26=1;o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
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
      if(old&&!C.r26force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר השינה הראשי: "מאזני התכשיטים" - בוחרים שתי אבנים שסכומן שווה למשקל על הכף */
  try{variant('f2_master','jewelscale',function(box,g){
    head(box,'💎 מאזני התכשיטים','על כף המאזניים משקל. בחרו שתי אבנים שסכום משקלן שווה לו בדיוק. שלושה סבבים.');
    var n=0,target=0,vals=[],sel=[],bs=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var tg=el('div','text-align:center;font-size:28px;font-weight:bold;color:#ffe9b0;margin:6px 0;direction:ltr',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,76px);gap:8px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    var GEM=['💎','🔷','🔶','🟣','🟢','🔴'];
    function pairs(v,t){var c=0;for(var i=0;i<v.length;i++)for(var j=i+1;j<v.length;j++)if(v[i]+v[j]===t)c++;return c;}
    function round(){var v,t,tries=0;do{v=[];while(v.length<6){var x=1+Math.floor(Math.random()*15);if(v.indexOf(x)<0)v.push(x);}
      var a=Math.floor(Math.random()*6),b=(a+1+Math.floor(Math.random()*5))%6;t=v[a]+v[b];tries++;}while(pairs(v,t)!==1&&tries<200);
      vals=v;target=t;sel=[];tg.textContent='⚖️ '+target;
      bs.forEach(function(b,i){b.textContent=GEM[i]+' '+vals[i];b.style.background='rgba(255,255,255,.1)';});info.textContent='סבב '+(n+1)+' מתוך 3';}
    for(var i=0;i<6;i++)(function(i){var b=el('button',BTN+'width:76px;height:60px;font-size:20px',null,grid);bs.push(b);
      b.onclick=function(){if(g.dead||sel.indexOf(i)>=0)return;sel.push(i);b.style.background='rgba(255,220,100,.35)';C.sfx('pick');
        if(sel.length===2){if(vals[sel[0]]+vals[sel[1]]===target){n++;snd(500+n*150,0,.12);
            if(n>=3){C.sfx('ok');g.fin(function(){g.win('המאזניים מאוזנים. המגירה נפתחת.');},300);}else{g.fin(round,350);}}
          else{C.sfx('bad');info.textContent='הסכום לא מתאים. נסו שוב.';sel=[];g.later(function(){bs.forEach(function(b){b.style.background='rgba(255,255,255,.1)';});},300);}}};})(i);
    round();
    g.solve=function(){g.fast=true;for(var r=0;r<3;r++){outer:for(var i=0;i<6;i++)for(var j=i+1;j<6;j++)if(vals[i]+vals[j]===target){bs[i].click();bs[j].click();break outer;}}};
  });}catch(e){ERR('jewelscale',e);}
  /* הספרייה: "אותיות מבולבלות" - מסדרים אותיות למילת חג */
  try{variant('f2_lib','scramble',function(box,g){
    head(box,'🔤 אותיות מבולבלות','האותיות של מילה מחג החנוכה התבלבלו. הקישו עליהן לפי הסדר הנכון. שלוש מילים.');
    var WORDS=['חנוכה','סביבון','מנורה','מכבים','גבורה','סופגניה','נרות','שמנים','גלגל','חשמונאים'],ord=shuf(WORDS),n=0,w='',pos=0,tiles=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var out=el('div','text-align:center;font-size:30px;font-weight:bold;min-height:44px;color:#ffe9b0;letter-spacing:4px',null,box);
    var row=el('div','display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:8px 0',null,box);
    function round(){w=ord[n];var s,k=0;do{s=shuf(w.split(''));k++;}while(s.join('')===w&&k<20);pos=0;out.textContent='';row.textContent='';tiles=[];
      s.forEach(function(ch){var b=el('button',BTN+'width:48px;height:56px;font-size:26px',ch,row);tiles.push(b);b.dataset.c=ch;
        b.onclick=function(){if(g.dead||b.disabled)return;
          if(ch===w[pos]){pos++;b.disabled=true;b.style.opacity=.35;out.textContent+=ch;C.sfx('pick');
            if(pos>=w.length){n++;snd(500+n*150,0,.12);if(n>=3){C.sfx('ok');g.fin(function(){g.win('המילים סודרו. הארון נפתח.');},350);}else g.fin(round,500);}}
          else{C.sfx('bad');info.textContent='לא האות הבאה. מתחילים את המילה מחדש.';pos=0;out.textContent='';tiles.forEach(function(t){t.disabled=false;t.style.opacity=1;});}};});
      info.textContent='מילה '+(n+1)+' מתוך 3';}
    round();
    g.solve=function(){g.fast=true;for(var r=0;r<3;r++){var ww=w;for(var i=0;i<ww.length;i++){for(var j=0;j<tiles.length;j++)if(!tiles[j].disabled&&tiles[j].dataset.c===ww[i]){tiles[j].click();break;}}}};
  });}catch(e){ERR('scramble',e);}

  /* ===== חפצים ===== */
  /* המרפסת: אדום חזה על המעקה, מקפץ ומטה ראש */
  try{var o1=gp(-11.55,0,-31.4,PI/2),rb=new T.Group(),rbs=0,rh;
    rb.position.set(0,1.0,0);o1.add(rb);
    ad(rb,gS,sm(0x8a6a4a,.9),.07,.06,.1,0,.06,0);ad(rb,gS,sm(0xe0602a,.8),.05,.045,.05,0,.05,.06);ad(rb,gB,sm(0x6a4a30,.9),.03,.01,.09,0,.06,-.12).rotation.x=.3;
    rh=new T.Group();rh.position.set(0,.12,.07);rb.add(rh);ad(rh,gS,sm(0x8a6a4a,.9),.045,.045,.045,0,0,0);ad(rh,gS,sm(0xe0602a,.8),.03,.03,.02,0,-.01,.035);ad(rh,gB,sm(0xe0a030,.5),.008,.008,.025,0,0,.055);
    [-.02,.02].forEach(function(x){ad(rh,gS,sm(0x101010,.4),.006,.006,.006,x,.012,.04);ad(rb,gB,sm(0x6a4a30,.9),.004,.04,.004,x*1.5,.0,0);});
    anims.push(function(t){rbs=Math.max(0,rbs-.01);var u=(t*.4)%1;rh.rotation.z=(u<.25?Math.sin(u/.25*PI*2)*.5:0)+Math.sin(t*5)*rbs*.3;rb.position.y=1.0+(u>.6&&u<.7?Math.sin((u-.6)/.1*PI)*.05:0)+Math.abs(Math.sin(t*12))*rbs*.03;});
    item('f26_robin',-11.55,1.1,-31.4,.55,['אדום חזה 🐦 על המעקה. הוא מטה ראש אליך ומצייץ.','ציפור קטנה עם חזה כתום. היא לא פוחדת מהמכבים.','הוא קפץ רגע, התבונן, וחזר לשיר לירח.'],function(){rbs=3;snd(1200,1500,.06,'sine');});
    F('robin','f2_balc');}catch(e){ERR('robin',e);}
  /* חדר המוזיקה: מעמד תווים שהדף שלו מתהפך */
  try{var o2=gp(10.8,0,-27.5,-PI/2),pg=new T.Group(),pgs=0;
    ad(o2,gC,sm(0x2a2a30,.5,.5),.02,.95,.02,0,.47,0);[0,2.1,4.2].forEach(function(a){var l=ad(o2,gC,sm(0x2a2a30,.5,.5),.012,.3,.012,Math.sin(a)*.1,.13,Math.cos(a)*.1);l.rotation.z=Math.sin(a)*.4;l.rotation.x=-Math.cos(a)*.4;});
    ad(o2,gB,sm(0x2a2a30,.5,.5),.34,.24,.012,0,1.0,0);ad(o2,gB,sm(0xf4efe0,.9),.3,.2,.004,0,1.0,.01);
    for(var k=0;k<4;k++)ad(o2,gB,sm(0x303030,.8),.26,.003,.002,0,.94+k*.04,.014);
    pg.position.set(-.15,1.0,.014);o2.add(pg);ad(pg,gB,sm(0xf4efe0,.9),.15,.2,.003,.075,0,0);ad(pg,gB,sm(0x303030,.8),.003,.003,.002,.05,.04,.003);
    anims.push(function(t){var u=(t*.25)%1;pg.rotation.y=u<.2?-Math.sin(u/.2*PI)*1.2:0;if(pgs>0){pgs=Math.max(0,pgs-.015);pg.rotation.y=-Math.sin((3-pgs)/3*PI)*1.2;}});
    item('f26_musicstand',10.8,1.0,-27.5,.5,['מעמד תווים 🎼. הדף מתהפך כאילו מישהו מנגן בלי ידיים.','על הדף "מעוז צור", ובשוליים פתק: "יותר לאט בבית השני".','הנגן יצא לרגע. את התווים הוא השאיר פתוחים.'],function(){pgs=3;snd(523,659,.1,'triangle');});
    F('musicstand','f2_music');}catch(e){ERR('musicstand',e);}
  /* חדר המשחקים: יו-יו אדום תלוי מהתקרה מעל שולחן הפינג-פונג */
  try{var o3=gp(9.3,0,-31.5,0),yy=new T.Group(),yys=0,ys=null;
    ad(o3,gC,sm(0x4a3220,.8),.05,.02,.05,0,3.05,0);
    ys=ad(o3,gC,sm(0xf0f0e0,.9),.004,.4,.004,0,2.6,0);
    yy.position.set(0,2.2,0);o3.add(yy);ad(yy,gC,sm(0xc02828,.5),.08,.012,.08,0,.015,0).rotation.z=PI/2;ad(yy,gC,sm(0xc02828,.5),.08,.012,.08,0,-.015,0).rotation.z=PI/2;
    ad(yy,gC,sm(0xe0b030,.4,.5),.035,.03,.035,0,0,0).rotation.z=PI/2;
    anims.push(function(t){yys=Math.max(0,yys-.008);var u=(Math.sin(t*2.2)+1)/2;yy.position.y=2.0+u*.55*(1+yys*.2);yy.rotation.y=t*6;ys.scale.y=3.05-yy.position.y;ys.position.y=(3.05+yy.position.y)/2;});
    item('f26_yoyo',9.3,2.2,-31.5,.6,['יו-יו אדום על חוט 🪀. הוא עולה ויורד, עולה ויורד.','מישהו תלה אותו מהתקרה מעל שולחן הפינג-פונג. הוא לא מתעייף.','יו-יו אחד מחזיק את כל החדר במתח. ילדי המכבים אהבו כנראה.'],function(){yys=3;snd(300,450,.1,'sine');});
    F('yoyo','f2_games');}catch(e){ERR('yoyo',e);}
  /* חדר השינה הראשי: כסא נדנדה */
  try{var o4=gp(-10.6,0,-17.0,PI/2),rc=new T.Group(),rs=0;
    rc.position.set(0,0,0);o4.add(rc);var wd=sm(0x7a4a28,.8);
    [-.2,.2].forEach(function(z){var r=ad(rc,gB,wd,.5,.025,.03,0,.03,z);ad(rc,gB,wd,.03,.4,.03,-.17,.23,z);ad(rc,gB,wd,.03,.4,.03,.17,.23,z);ad(rc,gB,wd,.03,.5,.03,.2,.55,z).rotation.z=.15;ad(rc,gB,wd,.03,.28,.03,-.17,.5,z);});
    ad(rc,gB,sm(0x9a3a3a,.9),.4,.04,.46,0,.43,0);ad(rc,gB,sm(0x9a3a3a,.9),.05,.4,.4,.21,.65,0).rotation.z=.15;
    ad(rc,gB,wd,.4,.03,.03,0,.28,0);ad(rc,gB,wd,.4,.03,.03,0,.28,0);
    anims.push(function(t){rs=Math.max(0,rs-.006);rc.rotation.z=Math.sin(t*1.6)*(.04+rs*.1);});
    item('f26_rocker',-10.6,.5,-17.0,.5,['כסא נדנדה 🪑. הוא נע לאט, ואין בו אף אחד.','סבתא ישבה כאן ושרה "מעוז צור" עד שנרדמה.','שמיכה אדומה על המושב, עדיין חמימה. כמעט.'],function(){rs=3;snd(250,200,.14,'sine');});
    F('rocker','f2_master');}catch(e){ERR('rocker',e);}
});
