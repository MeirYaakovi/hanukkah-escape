addWing('r91_floor2',function(C){
  /* ריצה 91: קומה שנייה. שני משחקי חדר ושלושה חפצים (CASTLE.r91force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  var DKX=-11.3,DKZ=-24.6,MSX=6.4,MSZ=-27.1,SPX=11.3,SPZ=-19.5;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r91_'+k]=room;C.feats.push('r91:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r91=1;C.scene.add(root);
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
      if(old&&!C.r91force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR71=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r91games=C.r91games||{};C.r91games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[],cX=0,cZ=0;
  function near(x,z,r){var dx=cX-x,dz=cZ-z;return dx*dx+dz*dz<r*r;}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cX=cam.position.x;cZ=cam.position.z;var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});


  /* ===== משחקים ===== */
  /* חדר המשחקים: שעון הנרות הבינארי. משקלי הנרות שונים; מדליקים נרות עד שהסכום שווה ליעד */
  variant('f2_games','bincandle',function(box,g){
    head(box,'🕯️ נרות הסכום','לכל נר ערך משלו. הדליקו נרות כך שסכום הערכים שלהם יהיה בדיוק המספר שעל הלוח.');
    var vals=[1,2,4,8,16],i,j,t;for(i=4;i>0;i--){j=ri(0,i);t=vals[i];vals[i]=vals[j];vals[j]=t;}
    var target=ri(9,30),on=[0,0,0,0,0],bt=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var tg=el('div','text-align:center;font-size:44px;color:#e6b84a;margin:4px 0;border:2px solid rgba(255,255,255,.25);border-radius:14px;padding:4px;width:120px;margin-left:auto;margin-right:auto',target,box);
    var row=el('div','display:flex;gap:8px;justify-content:center;margin:12px 0;direction:ltr',null,box);
    function sum(){var s=0;for(var q=0;q<5;q++)if(on[q])s+=vals[q];return s;}
    function upd(){for(var q=0;q<5;q++){bt[q].firstChild.textContent=on[q]?'🔥':'';bt[q].style.background=on[q]?'rgba(255,200,80,.35)':'rgba(255,255,255,.1)';}
      var s=sum();info.textContent='סכום נוכחי: '+s;if(s===target&&!g.dead){C.sfx('ok');info.textContent='בדיוק '+target+'!';g.later(function(){g.win('הסכום נכון.');},500);}}
    for(var c=0;c<5;c++)(function(q){var b=el('button',BTN+'width:56px;height:120px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:2px;padding-bottom:6px',null,row);
      el('div','font-size:22px;height:28px','',b);el('div','width:14px;height:44px;background:#f0e4c0;border-radius:3px',null,b);el('div','font-size:20px;font-weight:bold;color:#fff',vals[q],b);bt.push(b);
      b.onclick=function(){if(g.dead)return;on[q]=on[q]?0:1;snd(300+q*80,0,.06,'sine');upd();};})(c);
    upd();
    g.solve=function(){var r=target;on=[0,0,0,0,0];[16,8,4,2,1].forEach(function(v){if(r>=v){r-=v;on[vals.indexOf(v)]=1;}});upd();};
  });

  /* ===== חפצים ===== */
  var wood=sm(0x5a3a22,.65),dwood=sm(0x3a2412,.6),brass=sm(0xc8a040,.35,.7),stone=sm(0x9a9488,.9);
  /* חדר האמבטיה: ברווז גומי צף בגיגית אמייל על שרפרף */
  try{var dk=gp(DKX,0,DKZ,0),dd,dv=0,drp=[];
    ad(dk,gC,wood,.26,.4,.26,0,.2,0);
    ad(dk,gC,sm(0xe8eef0,.3,.1),.3,.1,.3,0,.45,0);ad(dk,gC,sm(0x8fd0ee,.15,.1,0x103040),.26,.01,.26,0,.5,0);
    var dm=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.45,depthWrite:false});
    for(var q=0;q<2;q++){var r2=ad(dk,new T.RingGeometry(.9,1,16),dm,.1,.1,.1,0,.511,0);r2.rotation.x=-PI/2;drp.push(r2);}
    dd=new T.Group();dk.add(dd);dd.position.set(0,.51,0);
    ad(dd,gS,sm(0xf4d020,.4),.07,.05,.09,0,.05,0);ad(dd,gS,sm(0xf4d020,.4),.045,.045,.045,0,.12,.05);ad(dd,gK,sm(0xf08a20,.5),.012,.025,.012,0,.12,.1).rotation.x=PI/2;
    ad(dd,gS,sm(0x111111,.3),.008,.008,.008,-.025,.14,.08);ad(dd,gS,sm(0x111111,.3),.008,.008,.008,.025,.14,.08);ad(dd,gS,sm(0xf4d020,.4),.03,.03,.025,0,.07,-.09);
    anims.push(function(t){if(!near(DKX,DKZ,6))return;dv=Math.max(0,dv-.006);dd.position.y=.51+Math.sin(t*1.6)*.006+dv*Math.abs(Math.sin(t*12))*.03;dd.rotation.y=Math.sin(t*.5)*.9+dv*Math.sin(t*18)*.3;dd.rotation.z=Math.sin(t*1.3)*.06;
      for(var k=0;k<2;k++){var p=((t*.4+k*.5)%1);drp[k].scale.setScalar(.04+p*.11);drp[k].visible=p<.9;}});
    item('f91_duck',DKX,.55,DKZ,.38,['ברווז גומי 🦆 צף בגיגית על שרפרף עץ.','פיפ! הוא היחיד בחדר שלא חושש מהמים.','הוא כבר חמישים שנה בתפקיד שומר האמבטיה.'],function(){dv=1;[1800,2400,2000].forEach(function(q,i){setTimeout(function(){snd(q,0,.07,'square');},i*70);});});
    F('duck','f2_bath');}catch(e){}
  /* חדר המוזיקה: מעמד תווים עם דפים שמתהפכים */
  try{var ms=gp(MSX,0,MSZ,-PI/2),pg,pgt=0,pgs=0,tex2=C.canvasTex?C.canvasTex(128,160,function(c,w,h){c.fillStyle='#f4ecd8';c.fillRect(0,0,w,h);c.strokeStyle='#333';c.lineWidth=1;for(var s=0;s<4;s++)for(var l=0;l<5;l++){c.beginPath();c.moveTo(8,20+s*36+l*4);c.lineTo(w-8,20+s*36+l*4);c.stroke();}c.fillStyle='#222';for(var n=0;n<14;n++){c.beginPath();c.arc(14+n*8,22+(n%4)*36+((n*3)%5)*4,2.2,0,6.3);c.fill();}}):null;
    var pm=new T.MeshStandardMaterial({color:tex2?0xffffff:0xf4ecd8,map:tex2,roughness:.9,side:T.DoubleSide});
    ad(ms,gC,sm(0x222222,.4,.6),.012,1.1,.012,0,.55,0);for(var l3=0;l3<3;l3++){var a3=l3*2.094;var lg=ad(ms,gC,sm(0x222222,.4,.6),.007,.5,.007,Math.sin(a3)*.12,.22,Math.cos(a3)*.12);lg.rotation.set(Math.cos(a3)*.25,0,-Math.sin(a3)*.25);}
    var desk=new T.Group();ms.add(desk);desk.position.set(0,1.12,0);desk.rotation.x=-.3;
    ad(desk,gB,sm(0x1a1a1a,.5,.5),.5,.28,.012,0,0,0);ad(desk,gB,sm(0x1a1a1a,.5,.5),.5,.015,.06,0,-.135,.03);
    var pa=new T.Mesh(new T.PlaneGeometry(.22,.26),pm);pa.position.set(.12,.0,.008);desk.add(pa);
    var hg=new T.Group();hg.position.set(0,0,.009);desk.add(hg);pg=new T.Mesh(new T.PlaneGeometry(.22,.26),pm);pg.position.set(.12,0,0);hg.add(pg);
    var pb=new T.Mesh(new T.PlaneGeometry(.22,.26),pm);pb.position.set(-.12,0,.008);desk.add(pb);
    anims.push(function(t){if(!near(MSX,MSZ,6))return;if(pgs===0&&t>pgt){pgs=t;}
      if(pgs>0){var u=Math.min(1,(t-pgs)/.7);hg.rotation.y=-PI*(u*u*(3-2*u));hg.position.z=.009+Math.sin(u*PI)*.03;if(u>=1){pgs=-1;pgt=t+4;}}
      else if(pgs===-1&&t>pgt){pgs=-2;pgt=t;}
      if(pgs===-2){var v=Math.min(1,(t-pgt)/.5);hg.rotation.y=-PI*(1-v);if(v>=1){pgs=0;pgt=t+4;}}});
    item('f91_stand',MSX,1.1,MSZ,.4,['מעמד תווים 🎼 דף הפרטיטורה מתהפך מעצמו, כאילו מישהו מנגן.','"הגדרה נאה: כל התווים בהרמוניה, חוץ מהקוטף האחרון".','המנצח אמר פעם: דף אחד קדימה ושני דפים אחורה.'],function(){pgs=0;pgt=0;[523,659,784].forEach(function(q,i){setTimeout(function(){snd(q,0,.12,'triangle');},i*110);});});
    F('stand','f2_music');}catch(e){}
  /* חדר הילדים: מקרן כוכבים על שולחן קטן, כוכבים מסתובבים על התקרה */
  try{var sp=gp(SPX,0,SPZ,0),skyr;
    ad(sp,gC,sm(0xd8c8a0,.7),.2,.02,.2,0,.42,0);ad(sp,gC,sm(0xd8c8a0,.7),.03,.4,.03,0,.2,0);ad(sp,gC,sm(0xd8c8a0,.7),.14,.02,.14,0,.01,0);
    var pj=ad(sp,gS,sm(0x2a3a8a,.4,.2,0x0a1038),.07,.07,.07,0,.5,0);ad(sp,gC,sm(0xf4d46a,.5,.3,0x887020),.025,.015,.025,0,.57,0);
    var sk=C.canvasTex?C.canvasTex(256,256,function(c,w,h){c.clearRect(0,0,w,h);c.fillStyle='#fff';for(var n=0;n<46;n++){var a=Math.random()*6.28,rr=Math.sqrt(Math.random())*118,x=128+Math.cos(a)*rr,y=128+Math.sin(a)*rr,s=1.5+Math.random()*3;c.globalAlpha=.5+Math.random()*.5;c.beginPath();for(var q=0;q<10;q++){var R=q%2?s*.45:s,b=q*.628;c.lineTo(x+Math.sin(b)*R,y-Math.cos(b)*R);}c.closePath();c.fill();}}):null;
    skyr=new T.Mesh(new T.CircleGeometry(1.3,20),new T.MeshBasicMaterial({map:sk,transparent:true,opacity:.65,depthWrite:false,blending:T.AdditiveBlending,color:0xbfd8ff}));skyr.rotation.x=PI/2;skyr.position.set(0,3.17,0);sp.add(skyr);
    var gl=ad(sp,gS,sm(0xbfd8ff,.5,0,0xbfd8ff),.05,.05,.05,0,.5,0);gl.material=new T.MeshBasicMaterial({color:0xbfd8ff,transparent:true,opacity:.35,depthWrite:false});
    skyr.position.set(-.6,3.17,1.6);
    var spd=1;
    anims.push(function(t){if(!near(SPX,SPZ,7))return;skyr.rotation.z=t*.12*spd;gl.material.opacity=.3+Math.sin(t*2)*.08;spd=Math.max(1,spd-.01);});
    item('f91_starproj',SPX,.55,SPZ,.35,['מקרן כוכבים ✨ מקרין על התקרה שמיים מסתובבים.','לילה טוב, חדר הילדים. הכוכבים שומרים עליכם.','נראה את הגדי הגדול? הוא נמצא ממש מעל המיטה.'],function(){spd=5;[800,1000,1200].forEach(function(q,i){setTimeout(function(){snd(q,0,.08,'sine');},i*90);});});
    F('starproj','f2_nurs');}catch(e){}
});
