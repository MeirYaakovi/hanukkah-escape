addWing('r51_floor2',function(C){
  /* ריצה 51: קומה שנייה. שני משחקים וארבעה חפצים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r51_floor2 '+k,e);}catch(x){}}
  function F(k,room){C.feat['floor2_r51_'+k]=room;C.feats=C.feats||[];C.feats.push('r51:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.userData.r51=1;o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  var hits=[];
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;hits.push(h);return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.fin=function(f,ms){if(g.fast)f();else g.later(f,ms);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r51force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR51=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r51games=C.r51games||{})[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* המסדרון: שלושה גלגלי ספרות לפי סכומי זוגות */
  try{variant('f2_hall','dials3',function(box,g){
    head(box,'🎡 שלושה גלגלים','לכל גלגל ספרה מ-0 עד 9. הרמזים מראים מה סכום כל זוג גלגלים. כוונו את הגלגלים כך שכל הרמזים נכונים, ואז לחצו על האישור.');
    var t=[1+Math.floor(Math.random()*8),Math.floor(Math.random()*9),1+Math.floor(Math.random()*8)],v=[0,0,0];
    var names=['ימני','אמצעי','שמאלי'];
    var cl=[[0,1],[1,2],[0,2]];
    var rh=el('div','text-align:center;font-size:16px;line-height:1.8;color:#ffe9b0;margin-bottom:6px',null,box);
    cl.forEach(function(c){el('div','',names[c[0]]+' + '+names[c[1]]+' = '+(t[c[0]]+t[c[1]]),rh);});
    var row=el('div','display:flex;gap:10px;justify-content:center;direction:rtl;margin:8px 0',null,box),ds=[];
    for(var i=0;i<3;i++)(function(i){var w=el('div','display:flex;flex-direction:column;gap:4px;align-items:center',null,row);
      var up=el('button',BTN+'width:64px','▲',w),d=el('div','font-size:30px;font-weight:bold;width:64px;text-align:center;background:rgba(0,0,0,.35);border-radius:10px;padding:6px 0',null,w),dn=el('button',BTN+'width:64px','▼',w);ds.push(d);
      el('div','font-size:12px;opacity:.8',names[i],w);
      up.onclick=function(){if(g.dead)return;v[i]=(v[i]+1)%10;snd(300+v[i]*40,0,.05);paint();};
      dn.onclick=function(){if(g.dead)return;v[i]=(v[i]+9)%10;snd(300+v[i]*40,0,.05);paint();};})(i);
    var ok=el('button',BTN+'display:block;margin:6px auto;width:160px','✅ אישור',box);
    function good(){return cl.every(function(c){return v[c[0]]+v[c[1]]===t[c[0]]+t[c[1]];});}
    function paint(){ds.forEach(function(d,i){d.textContent=v[i];});}
    ok.onclick=function(){if(g.dead)return;if(good()){C.sfx('ok');g.fin(function(){g.win('הגלגלים ננעלו. הארגז נפתח.');},300);}else{C.sfx('bad');C.toast('אחד הסכומים לא מתאים.');}};
    paint();
    g.solve=function(){g.fast=true;v=t.slice();paint();ok.onclick();};
  });}catch(e){ERR('dials3',e);}
  /* חדר השינה: נרות לפי גובה מתוך רמזי השוואה */
  try{variant('f2_master','candleheights',function(box,g){
    head(box,'🕯️ נרות בגבהים שונים','ארבעה נרות בגבהים שונים. לפי הרמזים, הקישו עליהם מהנמוך לגבוה.');
    var cols=['🔴','🔵','🟢','🟡'],ord=[0,1,2,3].sort(function(){return Math.random()-.5;});
    /* ord[0] נמוך ביותר */
    var rh=el('div','text-align:center;font-size:16px;line-height:1.8;color:#ffe9b0;margin-bottom:6px',null,box);
    var clues=[];for(var i=0;i<3;i++)clues.push(cols[ord[i+1]]+' גבוה מ '+cols[ord[i]]);
    clues.sort(function(){return Math.random()-.5;}).forEach(function(c){el('div','',c,rh);});
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff',null,box);
    var row=el('div','display:flex;gap:10px;justify-content:center;margin:8px 0',null,box),got=[],bs=[];
    cols.forEach(function(c,i){var b=el('button',BTN+'width:66px;height:80px;font-size:30px',c,row);bs.push(b);b.onclick=function(){if(g.dead)return;tap(i);};});
    function tap(i){if(got.indexOf(i)>=0)return;if(ord[got.length]!==i){C.sfx('bad');got=[];bs.forEach(function(b){b.style.opacity=1;});info.textContent='לא נכון. מתחילים שוב.';return;}
      got.push(i);bs[i].style.opacity=.4;C.sfx('pick');snd(300+got.length*90,0,.08);info.textContent='נבחרו: '+got.length+' מתוך 4';
      if(got.length===4){C.sfx('ok');g.fin(function(){g.win('הנרות מסודרים. הארגז נפתח.');},300);}}
    g.solve=function(){g.fast=true;got=[];ord.forEach(tap);};
  });}catch(e){ERR('candleheights',e);}

  /* ===== חפצים ===== */

  /* המרפסת: דבורה מזמזמת סביב עציץ פרחים */
  try{var o1=gp(-5.4,0,-32.6,0),bee=new T.Group(),bz=0;
    var pot=sm(0xb5532f,.8),stm=sm(0x3a8a3a,.8),yl=sm(0xf2c41d,.6),bk=sm(0x1a1a1a,.6);
    ad(o1,gC,pot,.13,.22,.13,0,.11,0);ad(o1,gB,stm,.02,.4,.02,0,.42,0);
    [0xe84a7a,0xf5f5f5,0xe8a020].forEach(function(c,i){var a=i*2.1;ad(o1,gS,sm(c,.7),.07,.07,.07,Math.cos(a)*.1,.55+i*.04,Math.sin(a)*.1);});
    o1.add(bee);ad(bee,gS,yl,.045,.03,.03,0,0,0);ad(bee,gB,bk,.012,.032,.032,-.01,0,0);ad(bee,gB,bk,.012,.032,.032,.015,0,0);
    var wg=sm(0xdfeffd,.3);ad(bee,gS,wg,.02,.004,.03,0,.03,.03);ad(bee,gS,wg,.02,.004,.03,0,.03,-.03);
    anims.push(function(t){bz=Math.max(0,bz-.01);var a=t*(1.6+bz*3);bee.position.set(Math.cos(a)*(.3+bz*.1),.7+Math.sin(t*3)*.05,Math.sin(a)*.3);bee.rotation.y=-a;});
    item('f51_bee',-5.4,.6,-32.6,.45,['דבורה 🐝 מזמזמת סביב העציץ. היא עובדת גם בחורף.','היא האיצה! ריח של דבש באוויר.','דבורה קטנה, ועבודה גדולה.'],function(){bz=3;snd(480,520,.15,'sawtooth');});
    F('bee','f2_balc');}catch(e){ERR('bee',e);}
  /* חדר האמבטיה: שממית על הקיר */
  try{var o2=gp(-7.6,0,-22.12,0),gk=new T.Group(),gb=0;
    var gg=sm(0x7a9a4a,.7);o2.add(gk);gk.position.set(0,1.7,0);
    ad(gk,gS,gg,.14,.035,.025,0,0,0);ad(gk,gS,gg,.04,.03,.025,.15,0,0);ad(gk,gB,gg,.12,.012,.01,-.2,-.005,0);
    [[.07,.05],[.07,-.05],[-.07,.05],[-.07,-.05]].forEach(function(p){ad(gk,gB,gg,.04,.01,.01,p[0],p[1]>0?.04:-.04,0);});
    ad(gk,gS,sm(0x111111,.5),.008,.008,.008,.17,.01,.02);
    anims.push(function(t){gb=Math.max(0,gb-.01);var u=Math.sin(t*(.4+gb*2));gk.position.x=u*.45;gk.position.y=1.7+Math.sin(t*.7)*.15;gk.rotation.z=Math.cos(t*(.4+gb*2))*.25*(u>0?1:-1);gk.rotation.y=u>0?0:PI;});
    item('f51_gecko',-7.6,1.7,-22.2,.55,['שממית 🦎 זוחלת על קיר האמבטיה. מי הזמין אותה?','היא ברחה לצד השני. מהירה!','שממית נחמדה. אוכלת יתושים.'],function(){gb=3;snd(700,500,.08,'square');});
    F('gecko','f2_bath');}catch(e){ERR('gecko',e);}
  /* חדר המוזיקה: מניפה תלויה פותחת וסוגרת */
  try{var o4=gp(8.0,0,-30.12,PI),fn=new T.Group(),fb=0,bl=[];
    o4.add(fn);fn.position.set(0,1.9,0);ad(fn,gS,sm(0x5a3a1a,.6),.025,.025,.025,0,0,0);
    var fc=[0xd8433a,0xf2c41d,0x2f8a4a,0x2a6ab8,0xd8433a,0xf2c41d,0x2f8a4a];
    for(var f=0;f<7;f++){var pv=new T.Group();fn.add(pv);var bd=ad(pv,gB,sm(fc[f],.7),.1,.4,.01,0,.2,0);bl.push(pv);}
    anims.push(function(t){fb=Math.max(0,fb-.01);var o=(.5+.5*Math.sin(t*(.8+fb*2)))*.9;for(var i=0;i<7;i++)bl[i].rotation.z=(i-3)*o*.3;});
    item('f51_fan',8.0,1.9,-30.0,.5,['מניפה 🪭 צבעונית פותחת וסוגרת את עצמה על הקיר.','היא מתנפנפת. זה בטח מהמוזיקה.','מניפה לאנשים שמנגנים בחום.'],function(){fb=3;snd(400,300,.12,'sine');});
    F('fan','f2_music');}catch(e){ERR('fan',e);}
});
