addWing('r71_floor2',function(C){
  /* ריצה 71: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r71force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  var BLX=-10.9,BLZ=-20.8,BHX=-9.4,BHZ=-30.9,SLX=8.9,SLZ=-22.7,CHX=6.5,CHZ=-33.0;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r71_'+k]=room;C.feats.push('r71:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r71=1;C.scene.add(root);
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;root.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r71force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR71=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r71games=C.r71games||{};C.r71games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[],cX=0,cZ=0;
  function near(x,z,r){var dx=cX-x,dz=cZ-z;return dx*dx+dz*dz<r*r;}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cX=cam.position.x;cZ=cam.position.z;var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});


  /* ===== משחקים ===== */
  /* חדר המוזיקה: הד הפוך. נשמעת מנגינה של ארבעה צלילים, ומנגנים אותה מהסוף להתחלה */
  variant('f2_music','echorev',function(box,g){
    head(box,'🔔 ההד ההפוך','הפעמונים ינגנו ארבעה צלילים. ההד חוזר תמיד הפוך: נגנו אותם מהאחרון אל הראשון.');
    var cols=['#d8604a','#e8c04a','#6ab870','#5a9ad8'],fr=[392,494,587,784],seq=[],pos=0,busy=false,bt=[];
    for(var i=0;i<4;i++)seq.push(ri(0,3));
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var row=el('div','display:flex;gap:10px;justify-content:center;margin:10px 0;direction:ltr',null,box);
    function lit(k,on){bt[k].style.opacity=on?'1':'.55';bt[k].style.transform=on?'scale(1.12)':'scale(1)';}
    function play(){busy=true;pos=0;info.textContent='מקשיבים...';
      seq.forEach(function(k,i){g.later(function(){lit(k,1);snd(fr[k],0,.25,'sine');g.later(function(){lit(k,0);},330);},700+i*620);});
      g.later(function(){busy=false;info.textContent='עכשיו מהסוף להתחלה. ('+seq.length+' צלילים)';},700+seq.length*620);}
    function press(k,force){if(g.dead||(busy&&!force))return;lit(k,1);g.later(function(){lit(k,0);},180);snd(fr[k],0,.2,'sine');
      if(k===seq[seq.length-1-pos]){pos++;if(pos>=seq.length){C.sfx('ok');info.textContent='ההד נענה!';g.later(function(){g.win('ההד ההפוך נענה.');},400);}}
      else{pos=0;info.textContent='ההד התבלבל. מקשיבים שוב...';g.later(play,600);}}
    for(var c=0;c<4;c++)(function(k){var b=el('button',BTN+'width:64px;height:84px;font-size:28px;border-radius:32px 32px 14px 14px;opacity:.55;transition:all .12s;background:'+cols[k],'🔔',row);bt.push(b);b.onclick=function(){press(k,false);};})(c);
    g.later(play,500);
    g.solve=function(){busy=false;pos=0;for(var i=seq.length-1;i>=0;i--)press(seq[i],true);};
  });
  /* ספריית העיון: גלגל ההזזה. מילת חג מוצפנת; מסובבים את הגלגל עד שהמילה נקראת */
  variant('f2_lib','shiftwheel',function(box,g){
    head(box,'🔐 גלגל ההזזה','מזכיר הטירה הצפין מילה שקשורה לחג: כל אות הוזזה כמה צעדים באלפבית. סובבו את הגלגל עד שתיקרא מילה אמיתית.');
    var AB='אבגדהוזחטיכלמנסעפצקרשת',W=['חנוכה','מכבי','גבינה','סופגניה','לביבה','נרות','שמנונית'.replace('ן','נ')],k=ri(2,19),s=0,t=W[ri(0,W.length-1)];
    function sh(w,n){return w.split('').map(function(ch){var j=AB.indexOf(ch);return j<0?ch:AB[(j+n+44)%22];}).join('');}
    var cip=sh(t,k);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    el('div','text-align:center;font-size:14px;opacity:.8',"מוצפן",box);
    el('div','text-align:center;font-size:34px;letter-spacing:6px;color:#e6b84a;margin:2px 0 8px',cip,box);
    var out=el('div','text-align:center;font-size:34px;letter-spacing:6px;color:#fff;margin:6px 0;min-height:48px;border:2px dashed rgba(255,255,255,.3);border-radius:12px;padding:4px',cip,box);
    var row=el('div','display:flex;gap:14px;justify-content:center;align-items:center;margin:8px 0;direction:ltr',null,box);
    var cnt;
    function upd(){out.textContent=sh(cip,-s);cnt.textContent=s;
      if(W.indexOf(sh(cip,-s))>=0&&!g.dead){C.sfx('ok');info.textContent='המילה נחשפה!';g.later(function(){g.win('הצופן נפתח.');},500);}}
    var b1=el('button',BTN+'width:64px;height:56px','◀',row);cnt=el('div','font-size:22px;min-width:34px;text-align:center',0,row);var b2=el('button',BTN+'width:64px;height:56px','▶',row);
    b1.onclick=function(){if(g.dead)return;s=(s+21)%22;snd(300,0,.05,'triangle');upd();};
    b2.onclick=function(){if(g.dead)return;s=(s+1)%22;snd(400,0,.05,'triangle');upd();};
    g.solve=function(){s=k;upd();};
  });

  /* ===== חפצים ===== */
  var wood=sm(0x5a3a22,.65),dwood=sm(0x3a2412,.6),brass=sm(0xc8a040,.35,.7),stone=sm(0x9a9488,.9);
  /* חדר השינה הראשי: בלון קשור למשקולת, מתנדנד */
  try{var bo=gp(BLX,0,BLZ,0),bg=new T.Group(),bl,bs=0;
    ad(bo,gC,sm(0x8a7a60,.5,.5),.05,.04,.05,0,.02,0);bo.add(bg);bg.position.set(0,.05,0);
    ad(bg,gC,sm(0xe8e0d0,.9),.004,.85,.004,0,.85,0);
    bl=ad(bg,gS,sm(0xd8283a,.25,.1,0x300408),.19,.24,.19,0,1.85,0);ad(bg,gK,sm(0xd8283a,.4),.025,.04,.025,0,1.6,0).rotation.x=PI;
    ad(bg,gS,sm(0xffffff,.2,0,0x888888),.04,.06,.03,-.06,1.93,.14);
    anims.push(function(t){if(!near(BLX,BLZ,6))return;bs=Math.max(0,bs-.006);bg.rotation.z=Math.sin(t*.9)*.05+Math.sin(t*9)*bs*.12;bg.rotation.x=Math.cos(t*.7)*.04;bl.scale.y=.24+Math.sin(t*1.3)*.006+bs*.02;});
    item('f71_balloon',BLX,1.5,BLZ,.45,['בלון 🎈 קשור למשקולת קטנה ומתנדנד בנחת.','מישהו שכח אותו אחרי מסיבה. הוא לא מתלונן, רק מרחף.','הוא כבר שבועיים מתייחס לתקרה כאל חבר.'],function(){bs=1;[600,900,1300].forEach(function(q,i){setTimeout(function(){snd(q,0,.06,'sine');},i*60);});});
    F('balloon','f2_master');}catch(e){}
  /* המרפסת: אמבט ציפורים עם ציפור קופצנית וטבעות מים */
  try{var bb=gp(BHX,0,BHZ,0),bd,bhp=0,bv2=0,rp=[];
    ad(bb,gC,stone,.22,.05,.22,0,.025,0);ad(bb,gC,stone,.07,.6,.07,0,.35,0);ad(bb,gC,stone,.3,.07,.3,0,.7,0);ad(bb,gC,sm(0x8fd0ee,.2,.1,0x103040),.26,.01,.26,0,.74,0);
    var rm=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false});
    for(var q=0;q<2;q++){var r=ad(bb,new T.RingGeometry(.9,1,16),rm,.1,.1,.1,.08,.752,.05);r.rotation.x=-PI/2;rp.push(r);}
    bd=new T.Group();bb.add(bd);bd.position.set(-.08,.74,.04);
    ad(bd,gS,sm(0x6a8ac0,.7),.05,.045,.07,0,.06,0);ad(bd,gS,sm(0xd8d0b8,.7),.03,.03,.03,0,.1,.06);ad(bd,gK,sm(0xe8a030,.6),.008,.02,.008,0,.1,.095).rotation.x=PI/2;
    ad(bd,gB,sm(0x4a6aa0,.7),.01,.03,.07,0,.07,-.07);
    anims.push(function(t){if(!near(BHX,BHZ,6))return;bv2=Math.max(0,bv2-.006);var u=Math.sin(t*(2+bv2*5));bd.position.y=.74+(u>.7?(u-.7)*.1:0)+bv2*Math.abs(Math.sin(t*14))*.05;bd.rotation.y=Math.sin(t*.8)*.8+bv2*Math.sin(t*20)*.4;
      for(var k=0;k<2;k++){var p=((t*.5+k*.5+bv2*0)%1);rp[k].scale.setScalar(.03+p*.12);rm.opacity=.45;rp[k].visible=p<.9;}});
    item('f71_birdbath',BHX,.7,BHZ,.5,['אמבט ציפורים 🐦 ציפור כחולה מתרחצת וקופצת.','היא מתיזה מים על כל מי שמתקרב. בכוונה.','אף ציפור לא עזבה מפה יבשה.'],function(){bv2=1;[2200,2600,3000,2400].forEach(function(q,i){setTimeout(function(){snd(q,0,.05,'sine');},i*90);});});
    F('birdbath','f2_balc');}catch(e){}
  /* ספריית העיון: ערכת חותמת שעווה על השולחן הגדול. החותמת יורדת וחותמת אות */
  try{var so=gp(SLX,.83,SLZ,.3),sp,sk=0,sdisc;
    ad(so,gB,sm(0xf0e8d0,.9),.14,.003,.18,-.12,.002,0).rotation.y=.2;
    ad(so,gC,brass,.07,.012,.07,.1,.006,0);
    sdisc=ad(so,gC,sm(0xa81828,.4,.1,0x200004),.001,.008,.001,.1,.016,0);
    sp=new T.Group();so.add(sp);sp.position.set(.1,.14,0);ad(sp,gC,brass,.022,.05,.022,0,.06,0);ad(sp,gS,dwood,.03,.035,.03,0,.13,0);ad(sp,gC,brass,.035,.015,.035,0,.0,0);
    ad(so,gC,sm(0xa81828,.5),.012,.05,.012,.2,.025,.06);
    anims.push(function(t){if(!near(SLX,SLZ,6))return;if(sk>0){sk=Math.max(0,sk-.012);var d=sk>.5?(1-sk)*2:sk*2;sp.position.y=.14-Math.min(1,d)*.1;if(sk<.55){var q=.04*Math.min(1,(.55-sk)*3);sdisc.scale.set(q,.008,q);}}else sp.position.y=.14+Math.sin(t*1.2)*.003;});
    item('f71_seal',SLX,.95,SLZ,.3,['חותמת שעווה 📜 לחיצה, ונחתם בשעווה אדומה.','הטבעת חקוקה בה "מ.ח." והיא כבר חתמה על שלוש הסכמים לא ברורים.','אל תחתמו על שום דבר שלא קראתם. חוץ מזה.'],function(){sk=1;sdisc.scale.set(.001,.008,.001);[200,150,90].forEach(function(q,i){setTimeout(function(){snd(q,0,.09,'sawtooth');},i*100);});});
    F('seal','f2_lib');}catch(e){}
  /* חדר המשחקים: לוח שחמט, הפרש קופץ בצורת ר */
});
