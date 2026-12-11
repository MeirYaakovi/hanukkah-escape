addWing('r63_basement',function(C){
  /* ריצה 63: מרתף. שני משחקים חדשים (50/50; CASTLE.r63force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r63_'+k]=room;C.feats.push('r63:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8),gBell=new T.CylinderGeometry(.4,1,1,10,1,true);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r63=1;scene.add(root);
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;root.add(g);return g;}
  var on2=false,anims=[],cxz=[0,0];function near(x,z,r){var dx=cxz[0]-x,dz=cxz[1]-z;return dx*dx+dz*dz<(r||10)*(r||10);}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cxz[0]=cam.position.x;cxz[1]=cam.position.z;var on=cam.position.y<-1&&cam.position.z>17&&cam.position.z<39;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);if(b)tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!C.r63force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r63games=C.r63games||{};C.r63games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,160);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  /* ===== משחקים ===== */
  /* חדר הכביסה: "החלקת הסדינים" - פאזל החלקה 3x3 */
  variant('b_laundry','slidelaundry',function(box,g){
    head(box,'🧺 החלקת הסדינים','סדרו את הפריטים לפי המספרים, משמאל לימין ומלמעלה למטה, עם המשבצת הריקה בפינה הימנית התחתונה. לחצו על פריט שצמוד למשבצת הריקה כדי להחליק אותו.');
    var N=3,A,hist,moves=0,over=false,E=['👕','👖','🧦','🧣','🧤','👗','🩳','🧥'];
    var info=el('div','text-align:center;font-size:16px;min-height:24px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,76px);gap:5px;justify-content:center;margin:8px 0;direction:ltr',null,box),cells=[];
    for(var i=0;i<9;i++)(function(i){var b=el('button',BTN+'width:76px;height:76px;font-size:26px;line-height:1.1',null,grid);cells.push(b);b.onclick=function(){tap(i);};})(i);
    var rs=el('button',BTN+'display:block;margin:6px auto;padding:0 18px;height:48px','🔄 ערבוב מחדש',box);
    function nb(a){var r=Math.floor(a/N),c=a%N,o=[];if(r>0)o.push(a-N);if(r<N-1)o.push(a+N);if(c>0)o.push(a-1);if(c<N-1)o.push(a+1);return o;}
    function solved(){for(var i=0;i<8;i++)if(A[i]!==i+1)return false;return A[8]===0;}
    function draw(){for(var k=0;k<9;k++){var v=A[k],b=cells[k];b.textContent='';b.style.visibility=v?'visible':'hidden';if(v){b.appendChild(document.createTextNode(v+' '+E[v-1]));b.style.background=(v===k+1)?'rgba(240,170,60,.4)':'rgba(255,255,255,.12)';}}
      info.textContent='צעדים: '+moves;}
    function shuffle(){A=[1,2,3,4,5,6,7,8,0];hist=[];var z=8,prev=-1;for(var s=0;s<44;s++){var c=nb(z).filter(function(x){return x!==prev;});var x=c[ri(0,c.length-1)];A[z]=A[x];A[x]=0;hist.push(z);prev=z;z=x;}
      if(solved()){A=[1,2,3,4,5,6,7,0,8];hist=[8];}
      moves=0;over=false;draw();}
    function tap(i){if(g.dead||over)return;var z=A.indexOf(0);if(nb(z).indexOf(i)<0)return;A[z]=A[i];A[i]=0;moves++;C.sfx('pick');
      if(hist.length&&hist[hist.length-1]===i)hist.pop();else hist.push(z);
      draw();if(solved()){over=true;info.textContent='הכול מסודר! '+moves+' צעדים.';blip(600,900,.15);g.later(function(){g.win('הסדינים החלקו למקומם.');},450);}}
    rs.onclick=function(){if(over)return;shuffle();};
    shuffle();
    g.solve=function(){var h=hist.slice();while(h.length&&!over){var t=h.pop();tap(t);}};
  });

  /* ===== חפצים ===== */
  /* חדר הכביסה: מתלה כביסה תקרתי מתנדנד עם בגדים */
  try{var q1=gp(-7.9,0,34.6,0.3),rk=new T.Group(),hg=[],rs1=0,rp=0,wd=sm(0x6a4a28,.8),rp2=sm(0x9a7a4a,.95),cols=[0xb04040,0x4060a0,0xe0d8b8,0x508050,0xc09030];
    q1.scale.set(.85,.85,.85);q1.add(rk);rk.position.set(0,2.55,0);
    ad(rk,gB,wd,1.5,.04,.05,0,0,-.2);ad(rk,gB,wd,1.5,.04,.05,0,0,.2);for(var i=0;i<6;i++)ad(rk,gB,wd,.04,.03,.44,-.7+i*.28,.03,0);
    [[-.7,-.2],[.7,-.2],[-.7,.2],[.7,.2]].forEach(function(p){ad(q1,gC,rp2,.008,.35,.008,p[0],2.9,p[1]);});
    ad(q1,gB,sm(0x3a3a3a,.5,.6),.04,.06,.04,0,3.08,0);
    for(var j=0;j<5;j++){var h=new T.Group();h.position.set(-.55+j*.28,-.02,j%2?.2:-.2);rk.add(h);ad(h,gB,sm(cols[j],.9),.12,.3+(j%3)*.06,.015,0,-.17-(j%3)*.03,0);hg.push(h);}
    anims.push(function(t){if(!near(-7.9,34.6,9))return;rs1=Math.max(0,rs1-.008);var A=.03+rs1*.1;rk.rotation.z=Math.sin(t*1.1)*A;rk.rotation.x=Math.sin(t*.8+1)*A*.6;rk.position.y=2.55+Math.sin(t*1.1)*A*.2;for(var i=0;i<hg.length;i++)hg[i].rotation.z=Math.sin(t*1.6+i)*(.06+rs1*.2);});
    item('b63_rack',-7.9,2.1,34.6,1.2,['מתלה כביסה תקרתי 🧺 תלוי על חבלים ומתנדנד לאט עם הבגדים.','הוא עולה ויורד בגלגלת, כמו ספינה קטנה בנמל הכביסה.','הבגדים יבשים כבר שבוע. הם פשוט נהנים מהתנועה.'],function(){rs1=1;blip(220,260,.12);});
    F('obj_rack','b_laundry');}catch(e){}
  /* חדר הדוודים: מאוורר תקרה גדול עם שרשרת משיכה */
  try{var q2=gp(-1.6,0,25.0,0),bf=new T.Group(),fs=0,fa=0,ch=new T.Group(),fm=sm(0x3a3a3a,.5,.6),bl=sm(0x7a5a30,.8);
    ad(q2,gC,fm,.02,.3,.02,0,3.05,0);q2.add(bf);bf.position.set(0,2.88,0);ad(bf,gC,fm,.1,.1,.1,0,0,0);ad(bf,gC,sm(0xc8a040,.4,.6),.11,.02,.11,0,-.06,0);
    for(var i=0;i<4;i++){var bg=new T.Group();bg.rotation.y=i*PI/2;bf.add(bg);var bd=ad(bg,gB,bl,.5,.01,.12,.35,0,0);bd.rotation.z=.08;}
    q2.add(ch);ch.position.set(.08,2.8,0);ad(ch,gC,sm(0xc8a040,.4,.6),.004,.2,.004,0,-.1,0);ad(ch,gS,sm(0xc8a040,.4,.6),.016,.016,.016,0,-.21,0);
    anims.push(function(t){if(!near(-1.6,25,10))return;fs=Math.max(0,fs-.006);fa+=(.04+fs*.3);bf.rotation.y=fa;ch.rotation.z=Math.sin(t*2)*(.03+fs*.1);});
    item('b63_fan',-1.6,2.5,25.0,1.4,['מאוורר תקרה 🌀 הלהבות מסתובבות לאט מעל הדוד.','משכו בשרשרת והוא מאיץ לרגע. אחר כך חוזר לאט, כמו כולם.','האוויר כאן חם, אז המאוורר בעיקר מערבב אותו.'],function(){fs=1;blip(180,260,.2);});
    F('obj_fan','b_boiler');}catch(e){}
  /* מחסן: עכבר מציץ מחור בקיר */
  try{var q3=gp(5.3,0,28.4,PI/2),mo=new T.Group(),mc=0,ms2=0,mg2=sm(0x8a8a90,.9),pk=sm(0xe8a0a8,.8);
    ad(q3,gS,sm(0x050505,1),.15,.13,.02,0,.12,.01);
    q3.add(mo);mo.scale.set(1.6,1.6,1.6);mo.position.set(0,.06,-.2);
    ad(mo,gS,mg2,.04,.035,.07,0,.04,-.04);ad(mo,gS,mg2,.03,.028,.035,0,.045,.05);ad(mo,gS,pk,.012,.012,.012,0,.043,.085);
    ad(mo,gS,pk,.012,.014,.004,-.02,.07,.045);ad(mo,gS,pk,.012,.014,.004,.02,.07,.045);ad(mo,gS,sm(0x000000,.4),.004,.004,.004,-.012,.055,.075);ad(mo,gS,sm(0x000000,.4),.004,.004,.004,.012,.055,.075);
    ad(mo,gC,pk,.004,.12,.004,0,.03,-.14).rotation.x=PI/2;
    anims.push(function(t){if(!near(5.3,28.4,9))return;ms2=Math.max(0,ms2-.01);var c=((t*.18+ms2*0)%1),e=0;
      if(ms2>.5)e=0;else if(c<.15)e=c/.15;else if(c<.55)e=1;else if(c<.7)e=1-(c-.55)/.15;else e=0;
      mo.position.z=-.2+e*.34;mo.visible=e>.02;mo.rotation.y=Math.sin(t*3)*.12*e;mo.scale.y=1.6+Math.sin(t*14)*.04*(e>.9?1:0);});
    item('b63_peek',6.1,.15,28.4,.8,['עכבר מציץ 🐭 יוצא מהחור, מרחרח, וחוזר.','הוא לא רוצה גבינה. הוא רוצה לדעת מה אתם עושים כאן.','צ׳יק. זה כל מה שהוא אמר.'],function(){ms2=1;blip(3200,3600,.05);});
    F('obj_peek','b_storage');}catch(e){}
  /* חדר סודי: קדירת ברזל מבעבעת עם גחלים ובועות */
  try{var q4=gp(11.9,0,35.5,0),cb=[],cbm=[],cq=0,cp=0,lq=new T.MeshBasicMaterial({color:0x16801f}),em=new T.MeshBasicMaterial({color:0xff7a22,transparent:true,opacity:.8}),ir4=sm(0x1e1e22,.6,.5);
    var pot=ad(q4,gS,ir4,.3,.26,.3,0,.42,0);pot.scale.y=.2;ad(q4,gC,ir4,.27,.04,.27,0,.62,0);
    var rim=new T.Mesh(new T.TorusGeometry(1,.12,6,16),ir4);rim.scale.set(.27,.27,.27);rim.rotation.x=PI/2;rim.position.set(0,.64,0);q4.add(rim);
    ad(q4,gC,lq,.24,.01,.24,0,.655,0);
    [0,2.1,4.2].forEach(function(a){ad(q4,gC,ir4,.025,.24,.025,Math.sin(a)*.22,.12,Math.cos(a)*.22);});
    ad(q4,gC,em,.2,.005,.2,0,.01,0);
    for(var i=0;i<5;i++){var bm=new T.MeshBasicMaterial({color:0x99ffaa,transparent:true,opacity:0,depthWrite:false});cbm.push(bm);var bb=ad(q4,gS,bm,.03,.03,.03,0,.65,0);bb.visible=false;cb.push(bb);}
    anims.push(function(t){if(!near(11.9,35.5,9))return;cq=Math.max(0,cq-.012);var sp=.35+cq*1.4;cp+=.016*sp;
      for(var i=0;i<5;i++){var u=(cp+i/5)%1,b=cb[i];b.visible=u>.05;var sc=.02+Math.sin(u*PI)*.04+cq*.02;b.scale.set(sc,sc,sc);b.position.set(Math.sin(i*2.7)*.12,.65+u*.4,Math.cos(i*2.7)*.12);cbm[i].opacity=(1-u)*.7;}
      em.opacity=.7+Math.sin(t*9)*.15+Math.sin(t*23)*.08;lq.color.setHex(cq>.3?0x3fcf50:0x16801f);});
    item('b63_cauldron',11.9,.6,35.5,.8,['קדירת ברזל 🧪 הנוזל הירוק מבעבע לאט על גחלים אדומות.','זה לא מרק. אל תטעמו. מישהו כבר ניסה ושכח איך קוראים לו.','הבועות עולות, מתנפחות ונעלמות. כמו תוכניות של ראשי ועדים.'],function(){cq=1;blip(200,420,.2);blip(500,300,.1);});
    F('obj_cauldron','b_secret');}catch(e){}
  }catch(e){console.error('r63_basement',e);}
});
