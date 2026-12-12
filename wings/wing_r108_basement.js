addWing('r108_basement',function(C){
  /* ריצה 108: מרתף. שני משחקים חדשים (50/50; CASTLE.r108force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r108_'+k]=room;C.feats.push('r108:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8),gT=new T.TorusGeometry(1,.035,5,22);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r108=1;root.userData.r108root=1;scene.add(root);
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
      if(old&&!C.r108force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r108games=C.r108games||{};C.r108games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,260);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  /* ===== משחקים ===== */
  /* חדר הדוודים: "דלתות הדוד" - פאזל הזזה 3x3 עם אותיות, מסדרים לפי סדר האלף-בית */
  variant('b_boiler','boilerdoors',function(box,g){
    head(box,'🔥 דלתות הדוד','שמונה לוחות ברזל עם אותיות ומקום ריק אחד. לחצו על לוח שצמוד למקום הריק כדי להזיז אותו. סדרו את האותיות מהראשונה לאחרונה, משמאל לימין ומלמעלה למטה, כשהמקום הריק בפינה הימנית התחתונה.');
    var L=['א','ב','ג','ד','ה','ו','ז','ח'],b,over=false,mv=0;
    var gr=el('div','display:grid;grid-template-columns:repeat(3,72px);gap:5px;justify-content:center;direction:ltr;margin:8px 0',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    function solved(){for(var i=0;i<8;i++)if(b[i]!==i+1)return false;return b[8]===0;}
    function draw(){gr.textContent='';for(var i=0;i<9;i++)(function(k){var v=b[k];
      var c=el('button',BTN+'width:72px;height:72px;font-size:30px;font-weight:bold;'+(v?'background:linear-gradient(145deg,#6a5a50,#3a2e28);border-color:#c98a4a;color:#ffd9a0;':'background:rgba(0,0,0,.35);border-style:dashed;'),v?L[v-1]:'',gr);
      c.onclick=function(){if(g.dead||over||!v)return;var z=b.indexOf(0),r=Math.floor(k/3),cc=k%3,zr=Math.floor(z/3),zc=z%3;
        if(Math.abs(r-zr)+Math.abs(cc-zc)!==1){info.textContent='הלוח הזה לא צמוד למקום הריק.';return;}
        b[z]=v;b[k]=0;mv++;C.sfx('pick');blip(260+v*30,0,.05);info.textContent='מהלכים: '+mv;draw();if(solved())fin();};})(i);}
    function fin(){over=true;info.textContent='הדלתות מסודרות והדוד נפתח!';blip(600,900,.15);g.later(function(){g.win('כל האותיות במקומן.');},600);}
    function gen(){b=[1,2,3,4,5,6,7,8,0];var z=8,pz=-1;for(var n=0;n<90;n++){var r=Math.floor(z/3),c=z%3,o=[];
        if(r>0)o.push(z-3);if(r<2)o.push(z+3);if(c>0)o.push(z-1);if(c<2)o.push(z+1);o=o.filter(function(q){return q!==pz;});var q=o[ri(0,o.length-1)];
        b[z]=b[q];b[q]=0;pz=z;z=q;}
      if(solved()){b=[1,2,3,4,5,6,7,0,8];}draw();}
    gen();
    g.solve=function(){b=[1,2,3,4,5,6,7,8,0];draw();fin();};
  });
  /* החדר הסודי: "פעמוני המרתף" - משחק זיכרון, חוזרים על רצף של שבע צלצולים */
  variant('b_secret','bellmemory',function(box,g){
    head(box,'🔔 פעמוני המרתף','ארבעה פעמונים בצבעים שונים. הם יצלצלו ברצף, ואחר כך תצטרכו לחזור עליו בדיוק באותו סדר. טעות מתחילה את הרצף מחדש. אחרי שבע חזרות מוצלחות הכספת תיפתח.');
    var cols=['#e0584a','#4aa0ff','#58c878','#ffd04a'],fr=[392,466,523,659],seq=[],pos=0,busy=true,over=false,bt=[];
    var info=el('div','text-align:center;font-size:16px;min-height:24px;color:#bfe3ff;margin:6px 0',null,box);
    var gr=el('div','display:grid;grid-template-columns:repeat(2,84px);gap:10px;justify-content:center;margin:10px 0',null,box);
    for(var i=0;i<4;i++)(function(k){var c=el('button',BTN+'width:84px;height:84px;font-size:34px;border-color:'+cols[k]+';background:'+cols[k]+'55;opacity:.8','🔔',gr);bt.push(c);
      c.onclick=function(){if(g.dead||busy||over)return;flash(k);
        if(k!==seq[pos]){busy=true;info.textContent='טעות. מתחילים את הרצף מהתחלה.';g.later(play,1200);return;}
        pos++;if(pos===seq.length){if(seq.length>=7){fin();}else{busy=true;info.textContent='נכון! עוד צלצול אחד נוסף.';seq.push(ri(0,3));g.later(play,1000);}}};})(i);
    function flash(k){bt[k].style.opacity='1';bt[k].style.background=cols[k];blip(fr[k],0,.25);C.sfx('pick');g.later(function(){bt[k].style.opacity='.8';bt[k].style.background=cols[k]+'55';},320);}
    function play(){pos=0;busy=true;info.textContent='מקשיבים...';seq.forEach(function(k,i){g.later(function(){flash(k);},500+i*600);});
      g.later(function(){busy=false;info.textContent='עכשיו אתם. '+seq.length+' צלצולים.';},500+seq.length*600);}
    function fin(){over=true;busy=true;info.textContent='כל הרצף נשמע נכון!';blip(600,900,.15);g.later(function(){g.win('שבעה צלצולים בלי טעות.');},600);}
    seq=[ri(0,3),ri(0,3),ri(0,3)];play();
    g.solve=function(){fin();};
  });

  /* ===== חפצים ===== */
  function glass(h,o){return new T.MeshStandardMaterial({color:h,roughness:.1,metalness:.1,transparent:true,opacity:o||.3,depthWrite:false});}
  /* חדר הדוודים: מד לחץ על עמוד, המחט רועדת ומתיזה אדים */
  try{var q1=gp(3.8,0,28.4,PI),l1=0,kick=0,ndl=new T.Group(),pf=[],brs=sm(0xb08a3a,.35,.8);
    ad(q1,gC,sm(0x2a2a2e,.6,.5),.14,.03,.14,0,.015,0);ad(q1,gC,sm(0x3a3a40,.5,.6),.035,.55,.035,0,.3,0);
    var dial=ad(q1,gC,sm(0xf0ead8,.5),.17,.025,.17,0,.88,0);dial.rotation.x=PI/2;
    var rim=ad(q1,gT,brs,.17,.17,.17,0,.88,.0);rim.scale.z=3;
    var red=ad(q1,gB,sm(0xc02a20,.6),.045,.01,.004,-.115,.88,.016);red.rotation.z=-.9;red.position.set(.1,.96,.015);
    for(var tk=0;tk<9;tk++){var a=-2.3+tk*.575;var t2=ad(q1,gB,sm(0x222222,.7),.004,.018,.003,Math.sin(a)*.13,.88+Math.cos(a)*.13,.016);t2.rotation.z=-a;}
    ndl.position.set(0,.88,.022);q1.add(ndl);ad(ndl,gB,sm(0x161616,.6),.006,.12,.004,0,.06,0);ad(ndl,gS,brs,.014,.014,.01,0,0,0);
    for(var pi2=0;pi2<4;pi2++){pf.push(ad(q1,gS,sm(0xe8eef2,.9),.05,.05,.05,0,-9,0));pf[pi2].material=new T.MeshStandardMaterial({color:0xe8eef2,roughness:.9,transparent:true,opacity:.6,depthWrite:false});}
    ad(q1,gC,brs,.03,.12,.03,.14,.42,0).rotation.z=PI/2;
    anims.push(function(t){if(!near(3.8,28.4,9))return;var dt=Math.min(.1,t-l1);l1=t;kick=Math.max(0,kick-dt);
      ndl.rotation.z=-(.6+.9*(.5+.5*Math.sin(t*.7))+(kick>0?1.4*Math.min(1,kick)+.06*Math.sin(t*50):.03*Math.sin(t*9)));
      for(var i=0;i<4;i++){var p=pf[i];if(kick>0){var u=((t*1.2+i*.25)%1);p.position.set(.2+u*.1,.45+u*.7,0);p.scale.setScalar(.03+u*.09);p.material.opacity=.6*(1-u);}else p.position.y=-9;}});
    item('b108_gauge',3.8,.85,28.4,.8,['מד לחץ 🌡️ מפליז על עמוד ליד הדוודים. המחט מתנדנדת לאט באזור הבטוח.','סובבתם את המגוף! המחט קפצה לאדום והצינור התיז אדים.','מישהו צייר פס אדום בעט על הזכוכית. כנראה כדי שלא יתקרבו אליו.'],function(){kick=2;blip(300,200,.15);});
    F('obj_gauge','b_boiler');}catch(e){console.error('r108 gauge',e);}
  /* הכספת: שעון חול ענק על כן, מתהפך בלחיצה */
  try{var q2=gp(-3.6,0,31.6,.3),l2=0,fp=0,fa=0,tm2=0,hg=new T.Group(),sandT,sandB,strm,sd=sm(0xe0b860,.9);
    ad(q2,gC,sm(0x3a2412,.8),.2,.06,.2,0,.03,0);ad(q2,gC,sm(0x3a2412,.8),.2,.06,.2,0,1.07,0);
    hg.position.set(0,.55,0);q2.add(hg);
    ad(hg,gK,glass(0xcfe8f0,.28),.13,.22,.13,0,.2,0).rotation.x=PI;ad(hg,gK,glass(0xcfe8f0,.28),.13,.22,.13,0,-.2,0);
    ad(hg,gC,sm(0x8a6a2a,.5,.5),.14,.012,.14,0,.31,0);ad(hg,gC,sm(0x8a6a2a,.5,.5),.14,.012,.14,0,-.31,0);
    sandT=ad(hg,gS,sd,.09,.1,.09,0,.2,0);sandB=ad(hg,gS,sd,.09,.01,.09,0,-.29,0);strm=ad(hg,gC,sd,.004,.2,.004,0,-.1,0);
    for(var pp=0;pp<3;pp++){var a2=pp*2.09;ad(q2,gC,sm(0x6a4a22,.7),.012,.52,.012,Math.cos(a2)*.12,.55,Math.sin(a2)*.12);}
    anims.push(function(t){if(!near(-3.6,31.6,9))return;var dt=Math.min(.1,t-l2);l2=t;
      if(fp>0){fp=Math.max(0,fp-dt*1.2);hg.rotation.z=fa-PI*fp;}
      if(fp===0){tm2+=dt;var f=Math.min(1,tm2/40);sandT.scale.y=Math.max(.005,.1*(1-f));sandT.position.y=.1+.1*(1-f)+(.1*f?0:0);sandB.scale.y=.01+.11*f;sandB.position.y=-.3+.01+.1*f;strm.visible=f<1;}else strm.visible=false;});
    item('b108_hourglass',-3.6,.55,31.6,.8,['שעון חול ⏳ ענק. החול הזהוב יורד בחוט דק, והזמן במרתף נראה פתאום כמו משהו שאפשר לראות.','הפכתם את השעון! החול מתחיל לרדת מחדש.','אומרים שבשעון הזה מודדים בדיוק את הזמן שלוקח לנר להידלק.'],function(){if(fp>0)return;fp=1;fa+=PI;tm2=0;blip(400,300,.2);});
    F('obj_hourglass','b_vault');}catch(e){console.error('r108 hourglass',e);}
  /* מחסן חנוכה: עכבר מכרסם גבינה, בורח בלחיצה */
  try{var q3=gp(10.2,0,27.2,-.5),l3=0,run=0,ms=new T.Group(),hd3,ta3;q3.add(ms);
    ad(q3,gK,sm(0xf0c040,.6),.07,.05,.07,.12,.025,.02).rotation.y=.8;ad(q3,gS,sm(0xd8a820,.7),.012,.012,.012,.14,.03,.07);
    var gy=sm(0x8a8a90,.9);ad(ms,gS,gy,.06,.035,.035,0,.04,0);
    hd3=new T.Group();hd3.position.set(.06,.045,0);ms.add(hd3);ad(hd3,gK,gy,.025,.045,.025,.015,0,0).rotation.z=-PI/2;ad(hd3,gS,sm(0xe0a0a0,.8),.008,.008,.008,.04,0,0);
    ad(hd3,gS,sm(0xe8b0b8,.8),.018,.018,.004,-.005,.025,.02);ad(hd3,gS,sm(0xe8b0b8,.8),.018,.018,.004,-.005,.025,-.02);ad(hd3,gS,sm(0x111111,.4),.005,.005,.005,.025,.01,.012);ad(hd3,gS,sm(0x111111,.4),.005,.005,.005,.025,.01,-.012);
    ta3=ad(ms,gC,sm(0xe0a0a0,.8),.004,.09,.004,-.12,.025,0);ta3.rotation.z=PI/2-.2;
    ms.position.set(.02,0,0);
    anims.push(function(t){if(!near(10.2,27.2,9))return;var dt=Math.min(.1,t-l3);l3=t;
      if(run>0){run=Math.max(0,run-dt*.5);var u=run>.5?(1-run)*2:run*2;ms.position.set(.02-Math.min(.9,u*.9),Math.abs(Math.sin(t*30))*.01,-Math.min(.5,u*.5));ms.rotation.y=run>.5?.6:-.6+0;hd3.rotation.z=0;}
      else{ms.position.set(.02,0,0);ms.rotation.y=0;hd3.rotation.z=-.25+.2*Math.max(0,Math.sin(t*7));ta3.rotation.x=.3*Math.sin(t*2);}});
    item('b108_mouse',10.2,.1,27.2,.7,['עכבר קטן 🐭 מכרסם פינה של גבינה. הזנב שלו מתנועע לאט.','העכבר נבהל ורץ לחור, ותיכף חזר בשקט.','הוא אוכל רק גבינה צהובה. סופגניות הוא לא נוגע בהן, כנראה מדאגה לגזרה.'],function(){if(run>0)return;run=1;blip(1200,1500,.05);});
    F('obj_mouse','b_storage');}catch(e){console.error('r108 mouse',e);}
  /* חדר הכביסה: חבל כביסה עם חולצות מתנדנדות */
  try{var q4=gp(-9.5,0,36.9,0),l4=0,sw=0,sh4=[],cl4=[0xd04a4a,0x4a7ad0,0xe8d8a0,0x58a870];
    ad(q4,gC,sm(0x5a4a3a,.8),.03,.85,.03,-1.5,.43,0);ad(q4,gC,sm(0x5a4a3a,.8),.03,.85,.03,1.5,.43,0);
    ad(q4,gC,sm(0xc8b890,.9),.006,1.5,.006,0,.84,0).rotation.z=PI/2;
    var dr=ad(q4,gS,glass(0x8ac0e8,.7),.012,.018,.012,.9,.2,0);
    for(var sh=0;sh<4;sh++){var pg=new T.Group();pg.position.set(-1+sh*.65,.84,0);q4.add(pg);var cm=sm(cl4[sh],.9);
      ad(pg,gB,cm,.16,.2,.01,0,-.1,0);ad(pg,gB,cm,.05,.09,.01,-.12,-.045,0).rotation.z=.5;ad(pg,gB,cm,.05,.09,.01,.12,-.045,0).rotation.z=-.5;
      ad(pg,gS,sm(0xf0f0f0,.5),.012,.018,.008,-.04,0,.01);ad(pg,gS,sm(0xf0f0f0,.5),.012,.018,.008,.04,0,.01);sh4.push(pg);}
    var dp=0;
    anims.push(function(t){if(!near(-9.5,36.9,9))return;var dt=Math.min(.1,t-l4);l4=t;sw=Math.max(0,sw-dt*.5);
      for(var i=0;i<4;i++)sh4[i].rotation.z=Math.sin(t*1.1+i*1.7)*(.04+.35*sw);
      dp=(dp+dt*.8)%1;dr.position.y=.2-dp*.18;dr.position.x=.9;dr.scale.y=.018*(1-dp*.4);});
    item('b108_clothesline',-9.5,.7,36.9,1.2,['חבל כביסה 👕 עם חולצות מתייבשות. טיפה אחרי טיפה נופלת על הרצפה, והן מתנדנדות מעט.','תפסתם את החבל והחולצות התנדנדו חזק. נפלה עוד טיפה.','חולצה אחת עדיין קטנה. מישהו כנראה כיבס אותה חם מדי.'],function(){sw=1;blip(500,400,.1);});
    F('obj_clothesline','b_laundry');}catch(e){console.error('r108 clothesline',e);}
  }catch(e){console.error('r108_basement',e);}
});
