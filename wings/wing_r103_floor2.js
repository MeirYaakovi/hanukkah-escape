addWing('r103_floor2',function(C){
  /* ריצה 103: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r103force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r103_'+k]=room;C.feats.push('r103:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r103=1;C.scene.add(root);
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
      if(old&&!C.r103force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR103=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r103games=C.r103games||{};C.r103games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[],cX=0,cZ=0;
  function near(x,z,r){var dx=cX-x,dz=cZ-z;return dx*dx+dz*dz<r*r;}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cX=cam.position.x;cZ=cam.position.z;var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});




  /* ===== משחקים ===== */
  /* חדר האמבטיה: אריחי אור (כבו/הדליקו שכנים) */
  variant('f2_bath','tiles',function(box,g){
    head(box,'🛁 אריחי האמבטיה','כל אריח מואר או כבוי. לחיצה על אריח הופכת אותו ואת ארבעת שכניו (למעלה, למטה, ימין ושמאל). הדליקו את כל תשעת האריחים.');
    var st=[],i,presses=[],cells=[],moves=0;
    function flip(q,s){var x=q%3,y=(q/3)|0;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var a=x+d[0],b=y+d[1];if(a>=0&&a<3&&b>=0&&b<3)s[b*3+a]=!s[b*3+a];});}
    function allOn(){return st.every(function(v){return v;});}
    do{st=[];for(i=0;i<9;i++)st.push(true);presses=[];for(i=0;i<9;i++)if(Math.random()<.5)presses.push(i);presses.forEach(function(q){flip(q,st);});}while(allOn()||presses.length<3);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,76px);gap:6px;justify-content:center;margin:10px auto;direction:ltr',null,box);
    for(i=0;i<9;i++)(function(q){var b=el('button',BTN+'width:76px;height:76px;font-size:30px',null,grid);cells[q]=b;
      b.onclick=function(){if(g.dead)return;flip(q,st);moves++;snd(380+q*40,0,.07,'triangle');draw();};})(i);
    var row=el('div','display:flex;gap:10px;justify-content:center;margin-top:6px',null,box);
    function draw(){for(var j=0;j<9;j++){cells[j].textContent=st[j]?'💡':'';cells[j].style.background=st[j]?'rgba(255,224,120,.55)':'rgba(20,30,50,.7)';}
      if(allOn()&&!g.dead){C.sfx('ok');info.textContent='כל האריחים נדלקו!';g.later(function(){g.win('אריחי האמבטיה נדלקו.');},450);}
      else info.textContent='מהלכים: '+moves;}
    draw();
    g.solve=function(){for(var j=0;j<9;j++)st[j]=true;draw();};
  });
  /* סדנת התפירה: חידת סלילי צבע (מאסטרמיינד) */
  variant('f2_work','spools',function(box,g){
    head(box,'🧵 סלילי הצבע','בארגז הסלילים מסודרים ארבעה סלילים בצבעים שונים, מתוך חמישה. לחצו על סליל כדי להחליף צבע ואז על "בדיקה". 🟢 = צבע נכון במקום נכון, 🟡 = צבע נכון במקום אחר.');
    var COL=['🔴','🔵','🟢','🟠','🟣'],pool=[0,1,2,3,4],code=[],i,cur=[0,1,2,3],tries=0,btns=[];
    for(i=0;i<4;i++)code.push(pool.splice(ri(0,pool.length-1),1)[0]);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var row=el('div','display:flex;gap:8px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    for(i=0;i<4;i++)(function(q){var b=el('button',BTN+'width:64px;height:64px;font-size:34px',null,row);btns[q]=b;
      b.onclick=function(){if(g.dead)return;cur[q]=(cur[q]+1)%5;snd(300+cur[q]*70,0,.06,'triangle');draw();};})(i);
    var go=el('button',BTN+'display:block;margin:6px auto;padding:0 28px','🔍 בדיקה',box);
    var hist=el('div','margin:8px auto;max-width:300px;font-size:20px;text-align:center;direction:ltr;line-height:1.5',null,box);
    function draw(){for(var j=0;j<4;j++)btns[j].textContent=COL[cur[j]];}
    function check(){if(g.dead)return;var ex=0,co=0,j;for(j=0;j<4;j++){if(cur[j]===code[j])ex++;else if(code.indexOf(cur[j])>=0)co++;}
      tries++;var l=el('div','',cur.map(function(v){return COL[v];}).join('')+'  '+new Array(ex+1).join('🟢')+new Array(co+1).join('🟡')+(ex+co?'':'·'),hist);
      if(ex===4){C.sfx('ok');info.textContent='הצבעים נכונים!';g.later(function(){g.win('סלילי הצבע סודרו.');},450);return;}
      C.sfx('bad');info.textContent='ניסיון '+tries+'. '+ex+' במקום, '+co+' במקום אחר.';
      if(tries>=8){info.textContent='נגמרו הניסיונות. הארגז התערבב מחדש.';tries=0;hist.textContent='';code=[];pool=[0,1,2,3,4];for(j=0;j<4;j++)code.push(pool.splice(ri(0,pool.length-1),1)[0]);}}
    go.onclick=check;draw();info.textContent='שמונה ניסיונות. הצבעים בארגז שונים זה מזה.';
    g.solve=function(){for(var j=0;j<4;j++)cur[j]=code[j];draw();check();};
  });

  /* ===== חפצים ===== */
  var wood=sm(0x5a3a22,.65),brass=sm(0xc9a24a,.3,.8),dkw=sm(0x3a2412,.6);
  /* ספריית העיון: שעון סבא עם מטוטלת ידיים נעות */
  try{var gc=gp(7.2,0,-21.88,PI),pen,mh,hh,gcb=0;
    ad(gc,gB,dkw,.44,.18,.28,0,.09,0);ad(gc,gB,wood,.34,1.35,.22,0,.85,0);ad(gc,gB,dkw,.42,.06,.26,0,1.55,0);
    ad(gc,gB,wood,.4,.4,.25,0,1.78,0);ad(gc,gB,dkw,.46,.05,.3,0,2.02,0);ad(gc,gS,brass,.03,.03,.03,0,2.07,0);
    ad(gc,gC,sm(0xf2ead2,.8),.15,.008,.15,0,1.78,.128).rotation.x=PI/2;
    ad(gc,gB,sm(0x141a22,.3,.2),.24,.82,.01,0,.84,.112);
    mh=new T.Group();gc.add(mh);mh.position.set(0,1.78,.14);ad(mh,gB,sm(0x111111,.6),.006,.12,.004,0,.055,0);
    hh=new T.Group();gc.add(hh);hh.position.set(0,1.78,.139);ad(hh,gB,sm(0x111111,.6),.008,.08,.004,0,.035,0);
    pen=new T.Group();gc.add(pen);pen.position.set(0,1.46,.118);ad(pen,gB,brass,.006,.62,.004,0,-.31,0);ad(pen,gC,brass,.07,.008,.07,0,-.62,0).rotation.x=PI/2;
    anims.push(function(t){if(!near(7.2,-21.88,6))return;gcb=Math.max(0,gcb-.01);pen.rotation.z=Math.sin(t*3.1)*(.22+gcb*.2);mh.rotation.z=-t*.4*(1+gcb*30);hh.rotation.z=-t*.033;});
    item('f103_grandfather',7.2,1.2,-21.88,.5,['שעון סבא ⏰ מעץ אגוז. המטוטלת מתנדנדת, והזמן כאן הולך בדיוק כרצונו.','הוא מצלצל רק כשמסתכלים עליו. אולי הוא ביישן.','על הלוח חרוטה הכתובת: "הזמן הוא הנר שנשרף לאט".'],function(){gcb=1;[392,330,262,196].forEach(function(q,i){setTimeout(function(){snd(q,0,.3,'sine');},i*380);});});
    F('grandfather','f2_lib');}catch(e){}
  /* חדר האמבטיה: אקווריום כדורי עם דג זהב */
  try{var fbw=gp(-7.0,0,-25.2,0),fish,bub=[],fed=0,gl=new T.MeshStandardMaterial({color:0xaee4ff,roughness:.05,transparent:true,opacity:.22,depthWrite:false});
    ad(fbw,gC,wood,.17,.85,.17,0,.425,0);ad(fbw,gC,brass,.22,.03,.22,0,.86,0);
    ad(fbw,gS,gl,.2,.2,.2,0,1.07,0);ad(fbw,gS,new T.MeshStandardMaterial({color:0x6ab0d8,roughness:.1,transparent:true,opacity:.35,depthWrite:false}),.19,.15,.19,0,1.04,0);
    ad(fbw,gC,sm(0xb89060,.9),.14,.02,.14,0,.89,0);
    var wd=ad(fbw,gK,sm(0x2f9a4a,.8),.025,.2,.025,.06,.96,.03);wd.rotation.z=.2;ad(fbw,gK,sm(0x2f9a4a,.8),.02,.16,.02,-.05,.95,-.02).rotation.z=-.3;
    fish=new T.Group();fbw.add(fish);var fo=sm(0xff7a1c,.5);
    ad(fish,gS,fo,.07,.04,.028,0,0,0);ad(fish,gK,fo,.04,.06,.012,-.09,0,0).rotation.z=PI/2*-1+0;ad(fish,gS,sm(0x111111,.5),.008,.008,.008,.045,.012,.02);
    for(var bi=0;bi<3;bi++)bub.push(ad(fbw,gS,sm(0xdff6ff,.2),.008,.008,.008,0,1,0));
    anims.push(function(t){if(!near(-7,-25.2,6))return;fed=Math.max(0,fed-.012);var a=t*(.9+fed*2.5);fish.position.set(Math.cos(a)*.085,1.05+Math.sin(t*1.3)*.03,Math.sin(a)*.085);fish.rotation.y=-a+PI;
      for(var k=0;k<3;k++){var p=(t*.25+k*.33)%1;bub[k].position.set(.03-k*.03,.95+p*.25,-.03+k*.03);bub[k].visible=p<.95;}});
    item('f103_fishbowl',-7.0,1.0,-25.2,.4,['דג זהב 🐠 בקערה על עמוד. הוא שוחה בעיגול ושוכח כל שלוש שניות. מבנה חיים מצוין.','הבועות עולות. הדג עשה סיבוב חדש.','הוא מבקש מזון. אין לו שום שאלות נוספות.'],function(){fed=1;snd(1100,1400,.05,'sine');});
    F('fishbowl','f2_bath');}catch(e){}
  /* חדר הילדים: סביבון עץ ענק על בסיס */
  try{var dz=gp(5.4,0,-19.4,0),dr=new T.Group(),dsp=0,dtk=0,LET=['נ','ג','ה','פ'],dm=[],dmt;
    ad(dz,gC,wood,.2,.45,.2,0,.225,0);ad(dz,gC,brass,.23,.02,.23,0,.46,0);
    dr.position.set(0,.5,0);dz.add(dr);
    for(var fi=0;fi<4;fi++)(function(L){dm.push(new T.MeshStandardMaterial({map:C.canvasTex(128,128,function(c,w,h){c.fillStyle='#d9a84a';c.fillRect(0,0,w,h);c.strokeStyle='#7a4a14';c.lineWidth=6;c.strokeRect(5,5,w-10,h-10);c.fillStyle='#4a2a0c';c.font='bold 88px serif';c.textAlign='center';c.textBaseline='middle';c.fillText(L,w/2,h/2+4);}),roughness:.6}));})(LET[fi]);
    var top=sm(0xb8863a,.6);dm.splice(2,0,top,top);
    var dgeo=new T.BoxGeometry(.2,.2,.2);
    var dcb=new T.Mesh(dgeo,[dm[0],dm[1],top,top,dm[4],dm[5]]);dcb.position.y=.32;dr.add(dcb);
    ad(dr,gK,top,.1,.16,.1,0,.12,0).rotation.x=PI;ad(dr,gC,top,.015,.1,.015,0,.47,0);
    anims.push(function(t){if(!near(5.4,-19.4,6))return;dsp=Math.max(0,dsp-.01);dr.rotation.y=t*(.7+dsp*14);dr.rotation.z=Math.sin(t*3)*.03*dsp;});
    item('f103_dreidel',5.4,.85,-19.4,.4,['סביבון ענק 🪔 על עמוד. הוא מסתובב לאט כל הזמן, אבל לא יפול לעולם.','נ ג ה פ: נס גדול היה פה. על הסביבון הזה, גדול במיוחד.','הוא מסתובב מהר יותר כשלוחצים עליו, ואז עושה כאילו לא קרה כלום.'],function(){dsp=1;[500,600,700,800,900].forEach(function(q,i){setTimeout(function(){snd(q,0,.06,'triangle');},i*70);});});
    F('dreidel','f2_nurs');}catch(e){}
  /* המרפסת: אמבט ציפורים עם ציפור כחולה קופצנית */
  try{var bb=gp(-9.0,0,-32.4,0),bd,bwi,bdf=0,rip;
    ad(bb,gC,sm(0x9a9a92,.9),.1,.6,.1,0,.3,0);ad(bb,gC,sm(0x8a8a82,.9),.2,.05,.2,0,.02,0);ad(bb,gC,sm(0xa8a8a0,.85),.26,.07,.26,0,.64,0);
    ad(bb,gC,sm(0x3a7aa8,.1,0,0x081a28),.23,.01,.23,0,.68,0);
    rip=ad(bb,gC,sm(0xd8f0ff,.2),.05,.004,.05,.04,.685,.02);
    bd=new T.Group();bb.add(bd);bd.position.set(-.1,.74,0);var bl=sm(0x2a6ad0,.6),bw=sm(0xf0f0f0,.6);
    ad(bd,gS,bl,.045,.035,.03,0,0,0);ad(bd,gS,bw,.03,.02,.025,.008,-.012,0);bwi=ad(bd,gS,bl,.025,.025,.025,.042,.03,0);
    ad(bd,gK,sm(0xe8a020,.5),.008,.02,.008,.07,.03,0).rotation.z=-PI/2;ad(bd,gK,bl,.012,.05,.012,-.07,-.005,0).rotation.z=PI/2+.3;
    ad(bd,gS,sm(0x111111,.5),.004,.004,.004,.055,.04,.014);
    anims.push(function(t){if(!near(-9.0,-32.4,6))return;bdf=Math.max(0,bdf-.012);var c=Math.sin(t*1.7);bd.position.y=.74+Math.max(0,Math.sin(t*5+bdf*8))*.02*(1+bdf*3);bd.position.x=-.1+Math.sin(t*.8)*.02;
      bwi.position.y=.03-Math.max(0,Math.sin(t*3.1))*.025;bd.rotation.z=Math.sin(t*3.1)*.12;bd.rotation.y=bdf*Math.sin(t*20)*.8;var s=1+((t*.5)%1)*.8;rip.scale.set(.05*s,.004,.05*s);rip.visible=((t*.5)%1)<.8;});
    item('f103_birdbath',-9.0,.85,-32.4,.4,['אמבט ציפורים 🐦 מאבן במרפסת. ציפור כחולה שותה ומתנפחת מרוב סיפוק.','היא קופצת מצד לצד. המים רועדים בכל קפיצה.','ציוץ קטן: היא מאשרת שהמים מצוינים.'],function(){bdf=1;snd(2200,2800,.05,'sine');setTimeout(function(){snd(2600,2000,.05,'sine');},130);});
    F('birdbath','f2_balc');}catch(e){}
});
