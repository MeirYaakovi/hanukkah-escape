addWing('r41_floor2',function(C){
  /* ריצה 41: קומה שנייה. שני משחקים וארבעה חפצים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r41_floor2 '+k,e);}catch(x){}}
  function F(k,room){C.feat['floor2_r41_'+k]=room;C.feats=C.feats||[];C.feats.push('r41:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.userData.r41=1;o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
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
      if(old&&!C.r41force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR41=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r41games=C.r41games||{})[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* סדנת התפירה: סידור חמישה סלילי חוט בצבעי הקשת בהחלפות של שכנים */
  try{variant('f2_work','spoolswap',function(box,g){
    head(box,'🧵 סדר הסלילים','סדרו את הסלילים לפי הצבעים בשורה העליונה (המטרה). הקישו על סליל ואז על שכן שלו כדי להחליף ביניהם.');
    var cols=['#d33','#e9a21b','#3a3','#27c','#82c'],names=['אדום','כתום','ירוק','כחול','סגול'];
    var tgt=[0,1,2,3,4],cur,i,sel=-1,moves=0;
    do{cur=shuf(tgt);}while(cur.join()===tgt.join()||cur.filter(function(v,i){return v===i;}).length>1);
    var tr=el('div','display:flex;gap:6px;justify-content:center;margin:6px 0;direction:rtl',null,box);
    tgt.forEach(function(c){el('div','width:30px;height:30px;border-radius:50%;background:'+cols[c]+';border:2px solid #fff6',null,tr);});
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff',null,box);
    var row=el('div','display:flex;gap:6px;justify-content:center;margin:8px 0;direction:rtl',null,box),bs=[];
    for(i=0;i<5;i++)(function(i){var b=el('button',BTN+'width:56px;height:64px;font-size:12px',null,row);bs.push(b);
      b.onclick=function(){if(g.dead)return;tap(i);};})(i);
    function paint(){bs.forEach(function(b,i){b.style.background=cols[cur[i]];b.textContent=names[cur[i]];b.style.outline=i===sel?'3px solid #fff':'none';});
      var ok=cur.filter(function(v,i){return v===i;}).length;info.textContent='במקום הנכון: '+ok+' מתוך 5 · החלפות: '+moves;}
    function tap(i){if(sel<0){sel=i;C.sfx('pick');paint();return;}
      if(Math.abs(sel-i)!==1){sel=i===sel?-1:i;paint();return;}
      var t=cur[sel];cur[sel]=cur[i];cur[i]=t;sel=-1;moves++;C.sfx('pick');snd(300+moves*20,0,.06);paint();
      if(cur.join()===tgt.join()){C.sfx('ok');g.fin(function(){g.win('הסלילים מסודרים כקשת. הארגז נפתח.');},300);}}
    paint();
    g.solve=function(){g.fast=true;var n=0;while(cur.join()!==tgt.join()&&n++<40){for(var k=0;k<4;k++)if(cur[k]>cur[k+1]){sel=k;tap(k+1);}}};
  });}catch(e){ERR('spoolswap',e);}
  /* המרפסת: כוכבים מוצגים עם מספרים לשנייה ואז מוסתרים. מקישים לפי הסדר */
  try{variant('f2_balc','starorder',function(box,g){
    head(box,'⭐ כוכבים לפי הסדר','הכוכבים יוצגו עם מספרים לכמה שניות ואז יוסתרו. הקישו עליהם לפי הסדר מ-1 עד 5. טעות מציגה את המספרים שוב.');
    var pos=shuf([[10,20],[50,10],[85,25],[25,60],[70,65],[45,85],[90,80],[8,85]]).slice(0,5),step=0,show=true,bs=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:4px',null,box);
    var sky=el('div','position:relative;width:min(300px,86%);height:200px;margin:6px auto;background:#0b1030;border-radius:12px;border:2px solid #fff3',null,box);
    pos.forEach(function(p,i){var b=el('button','position:absolute;left:'+p[0]+'%;top:'+p[1]+'%;width:48px;height:48px;margin:-24px 0 0 -24px;border:0;background:none;font-size:30px;color:#ffe27a;cursor:pointer;touch-action:manipulation',null,sky);bs.push(b);
      b.onclick=function(){if(g.dead||show)return;press(i);};});
    function paint(){bs.forEach(function(b,i){b.textContent=i<step?'🌟':(show?(i+1)+'⭐':'⭐');});}
    function reveal(){show=true;step=0;info.textContent='זכרו את הסדר...';paint();g.later(function(){show=false;info.textContent='הקישו לפי הסדר';paint();},2600);}
    function press(i){if(i!==step){C.sfx('bad');reveal();return;}
      step++;C.sfx('pick');snd(500+step*90,0,.08);paint();
      if(step>=5){C.sfx('ok');g.fin(function(){g.win('הכוכבים מסודרים. הארגז נפתח.');},300);}}
    reveal();
    g.solve=function(){g.fast=true;show=false;step=0;for(var i=0;i<5;i++)press(i);};
  });}catch(e){ERR('starorder',e);}

  /* ===== חפצים ===== */
  /* חדר המוזיקה: צ'לו נשען עם קשת שזזה */
  try{var o2=gp(11.1,0,-27.3,-.5),bw=new T.Group(),cb=0;
    var cw=sm(0x8a4a1c,.5);ad(o2,gS,cw,.2,.28,.07,0,.4,0);ad(o2,gS,cw,.15,.2,.065,0,.78,0);ad(o2,gB,sm(0x2a1a0c,.7),.03,.7,.03,0,1.25,0);ad(o2,gS,cw,.05,.05,.05,0,1.62,0);ad(o2,gC,sm(0x999999,.3,.8),.01,.12,.01,0,.06,0);
    bw.position.set(0,.5,.09);o2.add(bw);ad(bw,gB,sm(0xc8a060,.6),.015,.015,.6,0,0,0);
    anims.push(function(t){cb=Math.max(0,cb-.01);bw.position.x=Math.sin(t*(1.2+cb*5))*.06*(1+cb*1.5);});
    item('f41_cello',11.1,.8,-27.3,.5,['צ\'לו 🎻 נשען על הקיר. הקשת מחכה לנגן.','בום... צליל עמוק ורועד.','מנגינה איטית של ערב חנוכה.'],function(){cb=3;snd(110,146,.3,'sawtooth');});
    F('cello','f2_music');}catch(e){ERR('cello',e);}
  /* המרפסת: עכביש יורד על חוט */
  try{var o3=gp(-5.0,0,-30.6,0),sp=new T.Group(),sb=0;
    var thr=ad(o3,gB,sm(0xdddddd,.9),.005,1,.005,0,2.7,0);sp.position.set(0,2.2,0);o3.add(sp);
    var bk=sm(0x1a1a1a,.7);ad(sp,gS,bk,.05,.04,.05,0,0,0);ad(sp,gS,bk,.03,.03,.03,0,.01,.05);
    for(var s=-1;s<=1;s+=2)for(var q=0;q<3;q++){var l=ad(sp,gB,bk,.1,.005,.005,s*.07,0,(q-1)*.025);l.rotation.z=s*.5;}
    anims.push(function(t){sb=Math.max(0,sb-.01);var y=2.2-(Math.sin(t*.5)*.5+.5)*.35-sb*.15;sp.position.y=y;thr.position.y=(y+3.2)/2;thr.scale.y=3.2-y;});
    item('f41_spider',-5.0,2.2,-30.6,.45,['עכביש 🕷️ יורד על חוט. הוא בטח אוהב לשמור על סדר.','הוא מיהר לטפס חזרה. אל תדאגו, הוא לא נושך.','אורג רשת ליד הנרות. הוא נחשב למזל טוב.'],function(){sb=3;snd(900,1200,.06,'square');});
    F('spider','f2_balc');}catch(e){ERR('spider',e);}
  /* האמבטיה: צפרדע גומי קופצת על מדף קיר צפוני */
  try{var o4=gp(-8.3,0,-25.45,0),fr=new T.Group(),fh=0;
    var wb=sm(0x6a4a2a,.8);ad(o4,gB,wb,.4,.03,.14,0,1.0,0);ad(o4,gB,wb,.03,.12,.03,-.15,.93,-.04);ad(o4,gB,wb,.03,.12,.03,.15,.93,-.04);
    fr.position.set(0,1.03,0);fr.rotation.y=-.6;o4.add(fr);var gm=sm(0x3aa84a,.5);ad(fr,gS,gm,.07,.05,.06,0,.04,0);ad(fr,gS,gm,.04,.035,.04,.07,.07,0);
    ad(fr,gS,sm(0xffffff,.4),.012,.012,.012,.08,.105,.02);ad(fr,gS,sm(0xffffff,.4),.012,.012,.012,.08,.105,-.02);ad(fr,gB,gm,.05,.01,.02,-.06,.01,.05);ad(fr,gB,gm,.05,.01,.02,-.06,.01,-.05);
    anims.push(function(t){fh=Math.max(0,fh-.01);var j=Math.max(0,Math.sin(t*2.2));fr.position.y=1.03+j*.04+fh*Math.abs(Math.sin(t*9))*.08;fr.scale.y=1-(1-j)*.05;});
    item('f41_frog',-8.3,1.05,-25.45,.4,['צפרדע גומי 🐸 קופצת על המדף. רק מאמבטיה לאמבטיה.','קרוֹאָק! היא ביקשה שיוסיפו עוד מים.','נסיכה? אולי. נשיקה לא מומלצת.'],function(){fh=3;snd(200,300,.08,'square');});
    F('frog','f2_bath');}catch(e){ERR('frog',e);}
});
