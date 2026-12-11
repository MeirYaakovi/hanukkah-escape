addWing('r55_basement',function(C){
  /* ריצה 52: מרתף. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים; CASTLE.r55force=true כופה) וארבעה חפצים: תמנון בצנצנת, מטוה, אבן משחזת וסייסמוגרף. */
  try{
  var FBX=6.1,FBZ=24.2;
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r55_basement '+k,e);}catch(x){}}
  function F(k,room){C.feat['basement_r55_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r55:basement:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gO=new T.OctahedronGeometry(1,0),gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gTo=new T.TorusGeometry(1,.05,5,16);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r55=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);if(b)tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!old.isR14&&!C.r55force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];(C.r55games=C.r55games||{})[id]=nf;if(c!==nf){old=c&&!c.isR14?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* מסדרון הקטקומבות: "גשר הלפיד" - ארבעה אנשים, לפיד אחד, זמן מוגבל */
  try{variant('basement_hall','torchbridge',function(box,g){
    var P=[{n:'הילד',t:1,e:'🧒'},{n:'האחות',t:2,e:'👧'},{n:'האב',t:5,e:'👨'},{n:'הסבתא',t:10,e:'👵'}],LIM=17;
    head(box,'🔥 גשר הלפיד','ארבעה אנשים חוצים גשר צר בחושך. יש לפיד אחד, ולכל היותר שניים חוצים יחד, במהירות האיטי מביניהם. הלפיד חייב לחזור עם מי שחוצה חזרה. הלפיד כבה אחרי '+LIM+' דקות.');
    var side=[0,0,0,0],torch=0,sel={},time=0,i;
    var info=el('div','text-align:center;font-size:16px;color:#ffd9a0;margin:6px;min-height:22px',null,box);
    var rows=[el('div','margin:6px 0;padding:6px;border:2px dashed rgba(255,255,255,.25);border-radius:12px',null,box),el('div','margin:6px 0;padding:6px;border:2px dashed rgba(255,255,255,.25);border-radius:12px',null,box)];
    var go=el('button',BTN+'display:block;margin:8px auto;width:200px;font-size:19px','חצו עם הלפיד',box);
    function draw(){rows.forEach(function(r,s){r.textContent='';el('div','font-size:13px;opacity:.8;margin-bottom:4px',(s?'הצד השני':'הצד הזה')+(torch===s?' 🔥':''),r);
      var w=el('div','display:flex;gap:8px;justify-content:center;flex-wrap:wrap',null,r);
      P.forEach(function(p,k){if(side[k]!==s)return;var b=el('button',BTN+'width:76px;font-size:15px;line-height:1.2'+(sel[k]?';background:#6a5320;border-color:#ffd070':''),null,w);
        b.appendChild(document.createTextNode(p.e+' '+p.t));b.onclick=function(){if(g.dead||torch!==s)return;if(sel[k])delete sel[k];else if(Object.keys(sel).length<2)sel[k]=1;else{C.sfx('bad');return;}C.sfx('pick');draw();};});});
      info.textContent='זמן שעבר: '+time+' מתוך '+LIM+' דקות';}
    function cross(ids){if(g.dead||!ids.length||ids.length>2)return;var m=0;ids.forEach(function(k){side[k]=1-torch;m=Math.max(m,P[k].t);});torch=1-torch;time+=m;sel={};C.sfx('ok');blip(300,400,.08);
      if(side.every(function(s){return s===1;})){if(time<=LIM){draw();info.textContent='כולם חצו ב-'+time+' דקות!';g.later(function(){g.win('כולם עברו והלפיד עדיין דולק.');},400);return;}}
      if(time>=LIM&&!side.every(function(s){return s===1;})||time>LIM){info.textContent='הלפיד כבה. מתחילים מחדש.';C.sfx('bad');side=[0,0,0,0];torch=0;time=0;sel={};}
      draw();}
    go.onclick=function(){cross(Object.keys(sel).map(Number));};
    draw();
    g.solve=function(){cross([0,1]);cross([0]);cross([2,3]);cross([1]);cross([0,1]);};
  });}catch(e){ERR('torchbridge',e);}

  /* ===== חפצים ===== */
  var OCT=gO;
  /* היקב: תמנון בצנצנת זכוכית */
  try{var a1=gp(-11.25,0,24.7,PI/4),tent=[],t1;
    ad(a1,gB,sm(0x5a3a1a,.85),.55,.5,.55,0,.25,0);
    ad(a1,gC,new T.MeshStandardMaterial({color:0x9fd0e0,roughness:.1,transparent:true,opacity:.28,depthWrite:false}),.2,.5,.2,0,.78,0);
    ad(a1,gC,sm(0x3a2a1a,.7),.21,.03,.21,0,1.04,0);
    ad(a1,gS,sm(0xd8663a,.6),.1,.09,.1,0,.73,0);
    for(t1=0;t1<4;t1++){var p1=new T.Group();p1.position.set(Math.cos(t1*1.57+.4)*.06,.68,Math.sin(t1*1.57+.4)*.06);a1.add(p1);ad(p1,gC,sm(0xd8663a,.6),.018,.2,.018,0,-.1,0);tent.push(p1);}
    a1.userData.r55=1;
    anims.push(function(t){if(!inRoom('b_cellar'))return;for(var k=0;k<4;k++){tent[k].rotation.z=Math.sin(t*1.8+k*1.6)*.35;tent[k].rotation.x=Math.cos(t*1.5+k*1.1)*.3;}});
    item('b55_octopus',-11.25,.8,24.7,.6,['תמנון בצנצנת זכוכית 🐙. הוא מנופף לכם בזרוע אחת.','השלט אומר: "אל תפתחו". הוא נראה מרוצה מהצנצנת.','איך הוא נכנס לשם? אנחנו מעדיפים לא לדעת.']);
    F('obj_octopus','b_cellar');}catch(e){ERR('octopus',e);}
  /* הכביסה: מטוה עתיק עם גלגל מסתובב */
  try{var a2=gp(-7.6,0,34.4,0),wh,wd=sm(0x7a4a22,.8),k2;
    ad(a2,gB,wd,.5,.04,.3,0,.3,0);ad(a2,gB,wd,.04,.3,.04,-.18,.15,.1).rotation.z=.2;ad(a2,gB,wd,.04,.3,.04,.18,.15,.1).rotation.z=-.2;ad(a2,gB,wd,.04,.3,.04,0,.15,-.12).rotation.x=.2;
    ad(a2,gB,wd,.03,.35,.03,-.2,.5,0);ad(a2,gB,wd,.03,.35,.03,.2,.5,0);
    ad(a2,gC,sm(0xe8dcc0,.9),.03,.14,.03,.2,.62,0).rotation.z=PI/2*0+1.2;
    wh=new T.Group();wh.position.set(0,.5,.06);a2.add(wh);
    ad(wh,gTo,wd,.28,.28,.28,0,0,0);
    for(k2=0;k2<4;k2++)ad(wh,gB,wd,.012,.5,.012,0,0,0).rotation.z=k2*PI/4;
    ad(wh,gS,sm(0xb8923a,.4,.7),.03,.03,.03,0,0,0);
    a2.userData.r55=1;
    anims.push(function(t){if(!inRoom('b_laundry'))return;wh.rotation.z=-t*2.2;});
    item('b55_spinwheel',-7.6,.6,34.4,.6,['מטוה עתיק עם גלגל מסתובב 🧶. מישהו טווה פה חוטים בשביל הצעיף של החג.','הגלגל מסתובב ומסתובב. מי דוחף אותו? אל תשאלו.','באגדות מטוה כזה מרדים נסיכות. בכביסה הוא רק מרדים אתכם.']);
    F('obj_spinwheel','b_laundry');}catch(e){ERR('spinwheel',e);}
  /* הכספת: אבן משחזת עם ניצוצות */
  try{var a3=gp(1.25,0,31.5,0),gs,sp3=[],k3;
    ad(a3,gB,sm(0x3a3a40,.7,.4),.5,.05,.3,0,.04,0);ad(a3,gB,sm(0x3a3a40,.7,.4),.04,.4,.04,-.18,.25,0);ad(a3,gB,sm(0x3a3a40,.7,.4),.04,.4,.04,.18,.25,0);
    gs=new T.Group();gs.position.set(0,.5,0);a3.add(gs);
    ad(gs,gC,sm(0x8a857c,.95),.22,.05,.22,0,0,0).rotation.x=PI/2;
    ad(gs,gB,sm(0x4a4a50,.6),.2,.02,.04,0,0,0);
    for(k3=0;k3<4;k3++){var s3=ad(a3,gO,sm(0xffc040,.4,0,0xffa020),.012,.012,.012,.1,.5,.2);sp3.push(s3);}
    ad(a3,gB,sm(0x9a9aa4,.4,.8),.01,.05,.2,.0,.55,.28);
    a3.userData.r55=1;
    anims.push(function(t){if(!inRoom('b_vault'))return;gs.rotation.z=-t*4;
      for(var k=0;k<4;k++){var u=(t*1.6+k*.25)%1;sp3[k].position.set(.12+u*.03*(k-1.5),.5-u*u*.35,.12+u*.3);sp3[k].visible=u<.9;}});
    item('b55_grindstone',1.25,.6,31.5,.6,['אבן משחזת עם ניצוצות 🔥. מישהו מחדד פה משהו בכספת.','הניצוצות קטנים וחמודים. אל תגעו עם האצבע.','הסכין תהיה חדה בדיוק בזמן לסופגניות.']);
    F('obj_grindstone','b_vault');}catch(e){ERR('grindstone',e);}
  /* מסדרון הקטקומבות: סייסמוגרף עם תוף נייר */
  try{var a4=gp(12.25,0,20.5,0),ar,dr;
    ad(a4,gB,sm(0x3a4a3a,.7),.5,.3,.3,0,.15,0);ad(a4,gB,sm(0x2a2a30,.6),.52,.03,.32,0,.31,0);
    dr=new T.Group();dr.position.set(0,.45,0);a4.add(dr);ad(dr,gC,sm(0xefe6c8,.8),.1,.12,.1,0,0,0).rotation.z=PI/2;
    ad(a4,gB,sm(0x2a2a30,.6),.02,.3,.02,.2,.46,0);ad(a4,gB,sm(0x2a2a30,.6),.2,.02,.02,.1,.6,0);
    ar=new T.Group();ar.position.set(0,.45,.14);a4.add(ar);ad(ar,gB,sm(0xc03030,.5),.006,.006,.14,0,0,.07);
    a4.userData.r55=1;
    anims.push(function(t){if(!inRoom('basement_hall'))return;dr.rotation.x=t*.8;ar.rotation.y=Math.sin(t*5)*.14*(.5+.5*Math.sin(t*.7))+Math.sin(t*13)*.03;});
    item('b55_seismo',12.25,.45,20.5,.6,['סייסמוגרף עם תוף נייר 📈. המחט רועדת ממשהו רחוק.','רעידה קטנה. כנראה עוד מישהו גורר ארון בקומה למעלה.','הגרף עולה ויורד. גם אתם, אחרי הסופגניה השלישית.']);
    F('obj_seismo','basement_hall');}catch(e){ERR('seismo',e);}
  }catch(e){console.error('r55_basement',e);}
});
