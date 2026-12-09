addWing('r15_garden',function(C){
  /* ריצה 15: הגן. שני משחקי חדר חדשים (חממה: השקיית העציצים; אורווה: פעמוני האורווה; CASTLE.r15force=true כופה) וחמישה חפצים. */
  try{
  var T=C.THREE,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function F(k,room){C.feat['garden_r15_'+k]=room;C.feats&&C.feats.push('r15:garden-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gT=new T.TorusGeometry(1,.4,6,12);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r15=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};var h=C.mkHit(key,x,y,z,r);h.material.visible=false;return h;}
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
      if(old&&!old.isR15&&!C.r15force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR15=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c&&!c.isR15?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var cam=null,trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;scene.add(trk);trk.onBeforeRender=function(r,sc,c){cam=c;};
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חממה: "השקיית העציצים" - לחיצה על עציץ משנה אותו ואת שכניו; להשקות את כולם */
  variant('g_green','pots',function(box,g){
    head(box,'🪴 השקיית העציצים','לחיצה על עציץ מהפכת אותו ואת ארבעת שכניו (מושקה/יבש). השקו את כל תשעת העציצים.');
    var st,i,p,sol=[];
    function press(k,a){var r=Math.floor(k/3),c=k%3;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var rr=r+d[0],cc=c+d[1];if(rr>=0&&rr<3&&cc>=0&&cc<3)a[rr*3+cc]^=1;});}
    do{st=[1,1,1,1,1,1,1,1,1];sol=shuf([0,1,2,3,4,5,6,7,8]).slice(0,4);sol.forEach(function(k){press(k,st);});}while(st.every(function(v){return v;}));
    var info=el('div','text-align:center;font-size:16px;margin:6px 0;color:#bfe3ff',null,box),moves=0;
    var grid=el('div','display:grid;grid-template-columns:repeat(3,80px);gap:8px;justify-content:center',null,box),bs=[];
    function draw(){var n=st.reduce(function(a,b){return a+b;},0);info.textContent='מושקים: '+n+'/9 | לחיצות: '+moves;
      bs.forEach(function(b,k){b.textContent=st[k]?'🌱💧':'🥀';b.style.background=st[k]?'rgba(70,160,230,.4)':'rgba(160,110,50,.45)';});return n;}
    function tap(k){if(g.dead)return;press(k,st);moves++;C.sfx('pick');if(draw()===9)g.later(function(){g.win('כל העציצים מושקים ב-'+moves+' לחיצות.');},300);}
    for(i=0;i<9;i++)(function(k){var b=el('button',BTN+'height:80px;font-size:22px','',grid);b.onclick=function(){tap(k);};bs.push(b);})(i);
    draw();
    g.solve=function(){sol.forEach(function(k){bs[k].click();});};
  });
  /* אורווה: "פעמוני האורווה" - זיכרון רצף של ארבעה פעמונים */
  variant('g_stable','bells',function(box,g){
    head(box,'🔔 פעמוני האורווה','הקשיבו וצפו ברצף הפעמונים, ואז חזרו עליו בדיוק. טעות מתחילה את הרצף מחדש.');
    var N=5,seq=[],i,pos=0,play=true,E=['🐴','🐑','🐓','🐄'],F4=[392,494,587,698],col=['rgba(200,90,60,.55)','rgba(90,150,220,.55)','rgba(220,190,70,.55)','rgba(90,190,110,.55)'];
    for(i=0;i<N;i++)seq.push(Math.floor(Math.random()*4));
    var info=el('div','text-align:center;font-size:16px;margin:6px 0;color:#bfe3ff',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(2,100px);gap:10px;justify-content:center',null,box),bs=[];
    function lit(k,on){bs[k].style.background=on?col[k].replace('.55','1'):'rgba(255,255,255,.1)';bs[k].style.transform=on?'scale(1.06)':'';}
    function ring(k){lit(k,true);blip(F4[k],0,.25);g.later(function(){lit(k,false);},300);}
    function show(){play=true;pos=0;info.textContent='צופים ברצף...';var j=0;g.later(function nx(){if(j>=N){play=false;info.textContent='תורכם: '+N+' פעמונים';return;}ring(seq[j++]);g.later(nx,650);},500);}
    function tap(k){if(g.dead||play)return;ring(k);
      if(k!==seq[pos]){C.sfx('bad');info.textContent='טעות! שוב מההתחלה';play=true;g.later(show,900);return;}
      pos++;info.textContent='נכון: '+pos+'/'+N;
      if(pos>=N)g.later(function(){g.win('חזרתם על כל הרצף.');},400);}
    for(i=0;i<4;i++)(function(k){var b=el('button',BTN+'height:100px;font-size:40px;background:rgba(255,255,255,.1)',E[k]+'🔔',grid);b.onclick=function(){tap(k);};bs.push(b);})(i);
    show();
    g.solve=function(){g.tm.forEach(clearTimeout);play=false;pos=0;seq.forEach(function(k){bs[k].click();});};
  });

  /* ===== חפצים ===== */
  /* חצר הכניסה: פרפרים מרחפים סביב שיח */
  try{var a1=gp(18.2,0,5.4,0),bf=[],wm=sm(0xf0a030,.6),wm2=sm(0x5aa0e0,.6);
        for(var i=0;i<3;i++){var b=new T.Group();a1.add(b);var m=i===1?wm2:wm;
      ad(b,gB,m,.07,.004,.05,.045,0,0);ad(b,gB,m,.07,.004,.05,-.045,0,0);ad(b,gB,sm(0x222222,.8),.008,.008,.05,0,0,0);b.userData.w=[b.children[0],b.children[1]];b.userData.p=i*2.1;bf.push(b);}
    var fl=0;anims.push(function(t){if(!inRoom('g_court'))return;fl=Math.max(0,fl-.01);for(var i=0;i<3;i++){var b=bf[i],p=b.userData.p,s=t*(.6+fl)+p,r=.6+i*.15;b.position.set(Math.cos(s)*r,1.5+Math.sin(t*1.7+p)*.15+i*.1,Math.sin(s)*r);b.rotation.y=-s;var f=Math.sin(t*22+p)*.8;b.userData.w[0].rotation.z=f;b.userData.w[1].rotation.z=-f;}});
    item('g15_butterflies',18.2,1.6,5.4,.8,['שלושה פרפרים מרחפים בחצר 🦋. אף אחד מהם לא ביקש סופגנייה.','הפרפרים התפזרו לרגע ואז חזרו. ככה זה בחצר.','אחד הפרפרים נחת עליכם לשנייה והמשיך הלאה.'],function(){fl=1.5;blip(1500,1900,.06);});
    F('butterflies','g_court');}catch(e){}

  /* האגם: סירת נייר מתנדנדת */
  try{var a2=gp(41.6,0,-3.6,.5),bo=new T.Group();a2.add(bo);
    ad(bo,gB,sm(0xf4f0e0,.9),.34,.07,.12,0,0,0);ad(bo,gB,sm(0xf4f0e0,.9),.1,.08,.12,.2,.05,0).rotation.z=-.5;ad(bo,gB,sm(0xf4f0e0,.9),.1,.08,.12,-.2,.05,0).rotation.z=.5;
    ad(bo,gB,sm(0xe8e0cc,.9),.01,.22,.12,0,.17,0);ad(bo,gB,sm(0xd03030,.7),.1,.05,.005,0,.3,.06);
    var rp=0;anims.push(function(t){if(!inRoom('g_pond'))return;rp=Math.max(0,rp-.01);bo.position.y=.08+Math.sin(t*1.6)*.015;bo.rotation.z=Math.sin(t*1.3)*(.07+rp*.2);bo.rotation.y=Math.sin(t*.5)*.3+rp*Math.sin(t*9)*.2;});
    item('g15_paperboat',41.6,.3,-3.6,.6,['סירת נייר קטנה צפה על האגם ⛵. מישהו שיגר אותה ללא רשיון.','הסירה מתנדנדת. על המפרש מצויר דגל קטן.','הברווזים מסתכלים עליה בחשד.'],function(){rp=1.5;blip(500,700,.08);});
    F('paperboat','g_pond');}catch(e){}

  /* גן הוורדים: בית ציפורים עם ציפור קופצת */
  try{var a3=gp(21.4,0,-6.6,.3),bd=new T.Group();
    ad(a3,gC,sm(0x6a4a2a,.9),.05,.9,.05,0,.9,0);ad(a3,gB,sm(0xc89a5a,.85),.38,.3,.32,0,1.95,0);
    ad(a3,gB,sm(0x8a2a22,.8),.46,.04,.42,.12,2.2,0).rotation.z=-.5;ad(a3,gB,sm(0x8a2a22,.8),.46,.04,.42,-.12,2.2,0).rotation.z=.5;
    ad(a3,gC,sm(0x1a1208,.9),.07,.01,.07,0,1.95,.17).rotation.x=PI/2;ad(a3,gB,sm(0x6a4a2a,.9),.3,.025,.12,0,1.76,.2);
    bd.position.set(.08,1.86,.2);a3.add(bd);ad(bd,gS,sm(0x3a7ac8,.7),.06,.05,.05,0,0,0);ad(bd,gS,sm(0x3a7ac8,.7),.035,.035,.035,.05,.04,0);ad(bd,gB,sm(0xf0a020,.6),.03,.01,.01,.09,.04,0);
    var hp=0;anims.push(function(t){if(!inRoom('g_rose'))return;hp=Math.max(0,hp-.012);bd.position.y=1.86+Math.max(0,Math.sin(t*9))*(.02+hp*.08);bd.rotation.y=Math.sin(t*.8)*.4;});
    item('g15_birdhouse',21.4,1.9,-6.4,.7,['בית ציפורים על עמוד 🐦. הדיירת הכחולה מציצה החוצה.','הציפור צייצה שלוש פעמים. מישהו כאן מאוד מרוצה מהדירה.','על הדלת מדבקה: "אין פרסומות. תודה."'],function(){hp=1.5;blip(1700,2100,.05);});
    F('birdhouse','g_rose');}catch(e){}

  /* הפרדס: נדנדת צמיג תלויה על ענף */
  try{var a4=gp(35.4,0,11.2,PI/2),sw=new T.Group();
    ad(a4,gC,sm(0x6a4a2a,.95),.12,1.6,.12,-.9,1.6,0);ad(a4,gC,sm(0x6a4a2a,.95),.12,1.6,.12,.9,1.6,0);ad(a4,gB,sm(0x6a4a2a,.95),2.0,.1,.12,0,3.2,0);
    sw.position.set(0,3.15,0);a4.add(sw);ad(sw,gB,sm(0xcccccc,.5),.012,1.1,.012,.2,-.55,0);ad(sw,gB,sm(0xcccccc,.5),.012,1.1,.012,-.2,-.55,0);
    ad(sw,gT,sm(0x1c1c1e,.9),.28,.28,.28,0,-1.15,0).rotation.x=PI/2;
    var sp=0;anims.push(function(t){if(!inRoom('g_orchard'))return;sp=Math.max(0,sp-.004);sw.rotation.x=Math.sin(t*1.8)*(.08+sp*.4);});
    item('g15_tireswing',35.4,1.1,11.2,.9,['נדנדת צמיג 🛞. תלויה על עמוד ומחכה לילד הבא.','הנדנדה מתנדנדת גם בלי רוח. רוחות רפאים? חתולים? בטח חתולים.','על הצמיג כתוב בטוש: "נאסר על מבוגרים מעל 12 כוסות תה".'],function(){sp=1;blip(400,520,.1);});
    F('tireswing','g_orchard');}catch(e){}

  /* גינת הירק: חמניות שמסתובבות אחרי השחקן */
  try{var a5=gp(28.6,0,-1.6,0),hd=[];
    for(var q=0;q<3;q++){var x=-.55+q*.55,h=1.3+q%2*.35,hh=new T.Group();hh.position.set(x,h,0);a5.add(hh);
      ad(a5,gC,sm(0x3a7a2a,.9),.035,h/2,.035,x,h/2,0);ad(a5,gB,sm(0x3a8a2a,.9),.22,.02,.1,x+.1,h*.45,0).rotation.z=.4;
      ad(hh,gC,sm(0xe8b820,.7),.19,.015,.19,0,0,.04).rotation.x=PI/2;ad(hh,gC,sm(0x4a2a12,.9),.09,.025,.09,0,0,.055).rotation.x=PI/2;hd.push(hh);}
    var sf=0,cp=new T.Vector3(),tk=0;anims.push(function(t){if(!inRoom('g_veg'))return;sf=Math.max(0,sf-.012);tk++;if(tk%3||!cam)return;
      for(var i=0;i<3;i++){var dx=cam.position.x-(28.6-.55+i*.55),dz=cam.position.z+1.6;var ty=Math.atan2(dx,dz);hd[i].rotation.y+=(ty-hd[i].rotation.y)*.15;hd[i].rotation.z=Math.sin(t*20+i)*sf*.15;}});
    item('g15_sunflowers',28.6,1.4,-1.6,.8,['שלוש חמניות מביטות בכם 🌻. הן עוקבות אחרי כל תנועה.','החמניות מתעקשות להפנות את הראש אליכם. כנראה רוצות סלפי.','נותרו בהן גרעינים. לא לאכול לפני סוף המשחק.'],function(){sf=1.5;blip(600,800,.07);});
    F('sunflowers','g_veg');}catch(e){}
  }catch(e){console.error('r15_garden',e);}
});
