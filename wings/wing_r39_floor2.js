addWing('r39_floor2',function(C){
  /* ריצה 39: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r39force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r39_'+k]=room;C.feats.push('r39:floor2-'+k);}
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
      if(old&&!C.r39force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR39=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* סדנה: "סלילים בסדר" - לוחצים על המספרים 1 עד 9 בסדר עולה, והלוח מתערבב אחרי כל לחיצה נכונה */
  variant('f2_work','spoolorder',function(box,g){
    head(box,'🧵 סלילים בסדר','לחצו על הסלילים לפי המספרים, מ-1 עד 9. אחרי כל לחיצה נכונה הסלילים מתחלפים במקום. טעות מחזירה אתכם ל-1.');
    var nx=1,bs=[],ord=shuf([1,2,3,4,5,6,7,8,9]);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,60px);gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff','הבא: 1',box);
    var cols=['#e8b84a','#d8604a','#5aa0e0','#6ac07a','#c07ad0','#e89a4a','#4ac0c0','#d0d060','#e07aa0'];
    function paint(){for(var i=0;i<9;i++){var n=ord[i];bs[i].textContent=n;bs[i].style.background=n<nx?'rgba(255,255,255,.04)':cols[n-1];bs[i].style.color=n<nx?'#666':'#222';bs[i].style.opacity=n<nx?'.35':'1';}}
    for(var i=0;i<9;i++)(function(i){var b=el('button',BTN+'width:60px;height:60px;font-size:24px;font-weight:bold','',grid);bs.push(b);
      b.onclick=function(){if(g.dead)return;var n=ord[i];if(n<nx)return;
        if(n!==nx){C.sfx('bad');nx=1;ord=shuf(ord);info.textContent='טעות. מתחילים מ-1.';paint();return;}
        C.sfx('pick');snd(300+n*50,0,.07,'triangle');nx++;ord=shuf(ord);
        if(nx>9){paint();C.sfx('ok');g.later(function(){g.win('סידרתם את כל הסלילים.');},300);return;}
        info.textContent='הבא: '+nx;paint();};})(i);
    paint();
    g.solve=function(){var n=0;while(!g.dead&&nx<=9&&n++<30){for(var i=0;i<9;i++)if(ord[i]===nx){bs[i].click();break;}}};
  });
  /* אמבטיה: "ברווזים בתור" - ברווזון קופץ בתא אקראי לרגע, צריך ללחוץ עליו 6 פעמים */
  variant('f2_bath','duckpop',function(box,g){
    head(box,'🦆 ברווזים בתור','ברווזון מציץ מהמים לרגע קצר. תפסו אותו לפני שיצלול. שישה ברווזים ואתם בחוץ.');
    var hit=0,at=-1,cs=[],busy=false;
    var grid=el('div','display:grid;grid-template-columns:repeat(3,60px);gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff','נתפסו 0 מתוך 6',box);
    function clear(){at=-1;for(var i=0;i<9;i++){cs[i].textContent='🌊';cs[i].style.background='rgba(120,190,230,.2)';}}
    function pop(){if(g.dead)return;clear();var p;do{p=ri(0,8);}while(p===at);at=p;cs[p].textContent='🦆';cs[p].style.background='#f0d040';
      g.later(function(){if(at===p){clear();g.later(pop,350);}},1100-hit*90);}
    for(var i=0;i<9;i++)(function(i){var b=el('button',BTN+'width:60px;height:60px;font-size:28px','🌊',grid);cs.push(b);
      b.onclick=function(){if(g.dead)return;if(i!==at){C.sfx('bad');return;}
        hit++;C.sfx('pick');snd(600+hit*60,0,.07,'triangle');info.textContent='נתפסו '+hit+' מתוך 6';clear();
        if(hit>=6){C.sfx('ok');g.later(function(){g.win('תפסתם את כל הברווזים.');},300);}else g.later(pop,350);};})(i);
    g.later(pop,600);
    g.solve=function(){var n=0;while(!g.dead&&hit<6&&n++<12){if(at<0)at=0;cs[at].click();}};
  });

  /* ===== חפצים ===== */
  /* חדר השינה: חנוכייה על אדן עם להבות מהבהבות */
  try{var d1=gp(-9.0,0,-19.2,0),fls=[],hv=0;
    ad(d1,gB,sm(0x5a3a1c,.7),.9,.05,.22,0,.8,0);ad(d1,gB,sm(0x4a2e14,.7),.05,.8,.05,-.4,.4,0);ad(d1,gB,sm(0x4a2e14,.7),.05,.8,.05,.4,.4,0);
    ad(d1,gB,sm(0xd4a830,.3,.8),.7,.03,.1,0,.84,0);ad(d1,gC,sm(0xd4a830,.3,.8),.02,.08,.02,0,.9,0);
    var fm=new T.MeshBasicMaterial({color:0xffb830});
    for(var k=0;k<9;k++){var xx=(k-4)*.07;ad(d1,gC,sm(0xf4ecd8,.8),.012,.07,.012,xx,k===4?.99:.9,0);
      var fo=ad(d1,gS,fm,.014,.026,.014,xx,k===4?1.06:.97,0);fls.push(fo);}
    anims.push(function(t){hv=Math.max(0,hv-.01);for(var i=0;i<fls.length;i++){var s=1+Math.sin(t*9+i*1.7)*.18+hv*.5*Math.sin(t*20+i);fls[i].scale.y=.026*s;fls[i].scale.x=.014*(1.05-(s-1)*.3);}});
    item('f39_menorah',-9.0,.95,-19.2,.6,['חנוכייה קטנה על האדן 🕎. תשע להבות רוקדות.','הנס קרה כאן, באדן של חדר השינה.','נר אחד אחרי נר, וכל הלילה מתחמם.'],function(){hv=1;snd(660,880,.1,'sine');});
    F('menorah','f2_master');}catch(e){}
  /* חדר המשחקים: קובייה הונגרית מסתובבת על שולחן */
  try{var d2=gp(10.7,0,-18.6,0),cb=new T.Group(),cs2=0,ca=0;
    ad(d2,gC,sm(0x5a3a1c,.7),.3,.04,.3,0,.7,0);ad(d2,gC,sm(0x4a2e14,.7),.04,.7,.04,0,.35,0);ad(d2,gC,sm(0x4a2e14,.7),.2,.03,.2,0,.02,0);
    d2.add(cb);cb.position.set(0,.88,0);
    var cc=[0xd8403a,0xf0c030,0x3a7ae0,0x3ac060,0xe8e8e8,0xe87a2a];
    for(var a=0;a<3;a++)for(var b=0;b<3;b++)for(var c=0;c<3;c++){ad(cb,gB,sm(cc[(a+b*2+c)%6],.4),.055,.055,.055,(a-1)*.06,(b-1)*.06,(c-1)*.06);}
    anims.push(function(t){cs2=Math.max(0,cs2-.01);ca+=.012+cs2*.08;cb.rotation.y=ca;cb.rotation.x=.4+Math.sin(t*.8)*.1;});
    item('f39_cube',10.7,.9,-18.6,.6,['קובייה הונגרית 🧊. שישה צבעים וצרות רבות.','אף אחד לא הצליח לסדר אותה, גם לא בלילה השמיני.','מסתובבת לבד, כי אין לה סבלנות לפתרון.'],function(){cs2=1;snd(420,520,.08,'square');});
    F('cube','f2_nurs');}catch(e){}
  /* ספרייה: קלמר עם נוצת כתיבה שטובלת בדיו */
  try{var d3=gp(10.4,0,-25.0,0),qu=new T.Group(),qa=0,qs=0;
    ad(d3,gB,sm(0x4a2e14,.7),.7,.04,.28,0,.8,0);ad(d3,gB,sm(0x3a220e,.7),.05,.8,.05,-.3,.4,0);ad(d3,gB,sm(0x3a220e,.7),.05,.8,.05,.3,.4,0);
    ad(d3,gC,sm(0x101018,.3,.4),.04,.05,.04,.18,.85,0);ad(d3,gB,sm(0xe8dcb8,.9),.22,.01,.16,-.12,.83,0);
    d3.add(qu);qu.position.set(.18,.92,0);
    ad(qu,gC,sm(0xf4f0e0,.8),.006,.2,.006,0,.08,0).rotation.z=-.5;ad(qu,gB,sm(0xe8e0d0,.8),.04,.14,.004,.07,.14,0).rotation.z=-.5;
    anims.push(function(t){qs=Math.max(0,qs-.012);qa=Math.sin(t*(1.2+qs*3))*(.12+qs*.25);qu.rotation.z=qa;qu.position.y=.92-Math.max(0,Math.sin(t*(1.2+qs*3)))*.03;});
    item("f39_quill",10.4,.9,-25.0,.6,['נוצת כתיבה וקסת דיו 🪶. הנוצה טובלת מדי פעם.','כאן נכתבו מכתבים שאף אחד לא שלח.','עוד טבילה, ועוד שורה בקובץ הזיכרונות.'],function(){qs=1;snd(500,420,.1,'triangle');});
    F('quill','f2_lib');}catch(e){}
  /* גלריה: נרות צפים בקערה */
  try{var d4=gp(2.6,0,-24.2,0),tl=[],fq=0;
    ad(d4,gC,sm(0x5a3a1c,.7),.22,.04,.22,0,.6,0);ad(d4,gC,sm(0x4a2e14,.7),.04,.6,.04,0,.3,0);ad(d4,gC,sm(0x4a2e14,.7),.14,.03,.14,0,.02,0);
    ad(d4,gC,sm(0x8a9aa8,.3,.5),.18,.06,.18,0,.67,0);ad(d4,gC,sm(0x2a6a9a,.2,0,0x0a2a3a),.16,.01,.16,0,.7,0);
    var tfm=new T.MeshBasicMaterial({color:0xffc840});
    for(var q=0;q<3;q++){var tg=new T.Group();d4.add(tg);ad(tg,gC,sm(0xf4e8c8,.8),.03,.015,.03,0,0,0);ad(tg,gS,tfm,.01,.016,.01,0,.02,0);tl.push({g:tg,ph:q*2.1});}
    anims.push(function(t){fq=Math.max(0,fq-.01);for(var i=0;i<tl.length;i++){var o=tl[i],r=.045+fq*.02,an=t*(.4+fq*1.2)+o.ph;o.g.position.set(Math.cos(an)*r,.715+Math.sin(t*2+o.ph)*.004,Math.sin(an)*r);}});
    item('f39_floaters',2.6,.7,-24.2,.6,['קערת נרות צפים 🕯️. שלושה נרות מסתובבים במים.','המים שקטים, והאור רוקד עליהם.','נשיפה קלה, והנרות מתחילים לסייר.'],function(){fq=1;snd(780,980,.1,'sine');});
    F('floaters','f2_hall');}catch(e){}
});
