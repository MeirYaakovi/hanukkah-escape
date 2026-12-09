addWing('r17_floor2',function(C){
  /* ריצה 17: קומה שנייה. שני משחקים חדשים (CASTLE.r17force=true כופה) וארבעה חפצים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function F(k,room){C.feat['floor2_r17_'+k]=room;(C.feats=C.feats||[]).push('r17:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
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
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!old.isR17&&!C.r17force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR17=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;F('game_'+slug,id);}
  /* פעיל רק כשהשחקן בקומה השנייה */
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* המרפסת: "שלבי הירח" - מקישים על שלבי הירח לפי סדר, מהחדש ועד המלא */
  variant('f2_balc','moonphase',function(box,g){
    head(box,'🌙 שלבי הירח','הירח גדל לאורך החודש. הקישו על שלבי הירח לפי הסדר, מהירח החדש ועד המלא. טעות מתחילה מחדש.');
    var ph=['🌑','🌒','🌓','🌔','🌕'],ord=shuf([0,1,2,3,4]),nx=0,cells=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;flex-wrap:wrap',null,box);
    function tap(k){if(g.dead)return;
      if(k===nx){cells[k].style.background='rgba(255,200,80,.35)';nx++;C.sfx('pick');info.textContent=nx+' מתוך 5';
        if(nx>=5){C.sfx('ok');g.later(function(){g.win('הירח התמלא והמרפסת האירה.');},250);}}
      else{nx=0;cells.forEach(function(b){b.style.background='rgba(255,255,255,.1)';});C.sfx('bad');info.textContent='לא בסדר. מתחילים מהירח החדש.';}}
    ord.forEach(function(k){var b=el('button',BTN+'width:64px;height:64px;font-size:34px',ph[k],row);cells[k]=b;b.onclick=function(){tap(k);};});
    g.solve=function(){nx=0;for(var k=0;k<5&&!g.won;k++)cells[k].click();};
  });
  /* חדר המשחקים: "מגדל הנרות" - מגדל האנוי עם שלושה נרות. מעבירים את כולם לעמוד השמאלי */
  variant('f2_games','candletower',function(box,g){
    head(box,'🕯️ מגדל הנרות','העבירו את שלושת הנרות לעמוד השלישי. מזיזים נר אחד כל פעם, ולא מניחים נר גדול על קטן.');
    var pegs=[[3,2,1],[],[]],sel=-1,info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var row=el('div','display:flex;gap:10px;justify-content:center;direction:ltr',null,box),bt=[];
    var DC=['','#f4dc70','#e8c040','#d8a830'];
    function draw(){bt.forEach(function(b,i){b.textContent='';b.style.borderColor=i===sel?'#ffe9b0':'rgba(255,255,255,.25)';
      var st=pegs[i].slice().reverse();for(var s=0;s<3;s++){var v=st[s];el('div','height:22px;margin:2px auto;border-radius:6px;width:'+(v?v*26:6)+'px;background:'+(v?DC[v]:'rgba(255,255,255,.2)'),null,b);}});}
    function move(a,b){if(!pegs[a].length)return false;var d=pegs[a][pegs[a].length-1];if(pegs[b].length&&pegs[b][pegs[b].length-1]<d)return false;pegs[b].push(pegs[a].pop());return true;}
    function press(i){if(g.dead)return;
      if(sel<0){if(pegs[i].length){sel=i;}}
      else if(sel===i){sel=-1;}
      else{if(move(sel,i)){C.sfx('pick');info.textContent='';}else{C.sfx('bad');info.textContent='אי אפשר להניח נר גדול על קטן.';}sel=-1;}
      draw();
      if(pegs[2].length===3){C.sfx('ok');g.later(function(){g.win('המגדל הועבר והלוח נפתח.');},250);}}
    for(var i=0;i<3;i++)(function(i){var b=el('button',BTN+'width:96px;height:100px;padding:4px 0;direction:ltr',null,row);bt.push(b);b.onclick=function(){press(i);};})(i);
    draw();
    g.solve=function(){var mv=[];(function h(n,a,b,c){if(!n)return;h(n-1,a,c,b);mv.push([a,b]);h(n-1,c,b,a);})(3,0,2,1);
      pegs[0]=[3,2,1];pegs[1]=[];pegs[2]=[];sel=-1;mv.forEach(function(m){if(!g.won){bt[m[0]].click();bt[m[1]].click();}});};
  });

  /* ===== חפצים ===== */
  /* גלריית האבות: עששית נפט על הרצפה עם להבה מרצדת */
  try{var b1=gp(-2.3,0,-31.6,0),fl=null,fk=0;
    ad(b1,gC,sm(0x2a2a2e,.5,.6),.12,.03,.12,0,.015,0);ad(b1,gC,sm(0x2a2a2e,.5,.6),.1,.03,.1,0,.27,0);
    ad(b1,gC,sm(0xbfe6ff,.1,0,0x112233),.08,.2,.08,0,.15,0).material=new T.MeshStandardMaterial({color:0xcfeaff,transparent:true,opacity:.35,roughness:.1});
    fl=ad(b1,gS,new T.MeshBasicMaterial({color:0xffb040}),.03,.055,.03,0,.12,0);
    ad(b1,gC,sm(0x2a2a2e,.5,.6),.006,.12,.006,0,.34,0);
    anims.push(function(t){fk=Math.max(0,fk-.01);var s=1+Math.sin(t*17)*.12+Math.sin(t*9)*.1+fk*.6;fl.scale.set(.03*s,.055*(1+Math.sin(t*13)*.18+fk),.03*s);});
    item('f17_lantern',-2.3,.2,-31.6,.5,['עששית נפט 🏮. הלהבה רוקדת, ואבא של סבא אמר שזה כל מה שהיה לו.','הלהבה מרצדת. בכל נר קטן מסתתר נס גדול.','עששית ישנה. גם בחושך היא מוסיפה חום.'],function(){fk=1.2;snd(300,450,.15,'triangle');});
    F('lantern','f2_hall');}catch(e){}
  /* הספרייה: שעון חול גדול על הרצפה, מתהפך */
  try{var b2=gp(10.9,0,-24.4,-PI/2),hg=new T.Group(),hr=0,hs=0,gm=sm(0xc8a878,.3);
    ad(b2,gC,sm(0x4a3220,.8),.16,.03,.16,0,.015,0);hg.position.set(0,.4,0);b2.add(hg);
    ad(hg,gC,sm(0x4a3220,.8),.16,.03,.16,0,-.34,0);ad(hg,gC,sm(0x4a3220,.8),.16,.03,.16,0,.34,0);
    var cn=new T.ConeGeometry(1,1,10);
    ad(hg,cn,new T.MeshStandardMaterial({color:0xcfeaff,transparent:true,opacity:.3,roughness:.1}),.12,.3,.12,0,.18,0).rotation.x=PI;
    ad(hg,cn,new T.MeshStandardMaterial({color:0xcfeaff,transparent:true,opacity:.3,roughness:.1}),.12,.3,.12,0,-.18,0);
    var sd=ad(hg,cn,gm,.09,.22,.09,0,-.22,0);var top=ad(hg,gC,gm,.07,.05,.07,0,.2,0);
    anims.push(function(t){hs=Math.max(0,hs-.01);hr+=(hs>0?.08:0);hg.rotation.z=hr;var p=(t*.1)%1;top.scale.y=.01+.12*(1-p);top.position.y=.1+.1*(1-p);sd.scale.y=.05+.22*p;sd.position.y=-.32+.11*p;});
    item('f17_hourglass',10.9,.4,-24.4,.5,['שעון חול ⏳. הזמן זורם, אבל החג יחזור בשנה הבאה.','החול יורד גרגיר אחרי גרגיר, כמו שמן בפך.','מהפכים את הזמן, והוא מתחיל מחדש.'],function(){hs=1;snd(500,700,.2,'sine');});
    F('hourglass','f2_lib');}catch(e){}
  /* חדר המוזיקה: תווים צפים שעולים מהרמקול */
  try{var b3=gp(10.9,0,-28.4,-PI/2),nt=[],nb=0;
    ad(b3,gB,sm(0x2a1a14,.7),.3,.7,.3,0,.35,0);ad(b3,gC,sm(0x111111,.6),.09,.02,.09,0,.5,.16).rotation.x=PI/2;ad(b3,gC,sm(0x111111,.6),.05,.02,.05,0,.2,.16).rotation.x=PI/2;
    var nm=new T.MeshBasicMaterial({color:0xffd870,transparent:true,opacity:.8,depthWrite:false});
    for(var n=0;n<4;n++){var q=new T.Group();b3.add(q);ad(q,gS,nm,.03,.022,.015,0,0,0);ad(q,gB,nm,.006,.09,.006,.025,.045,0);ad(q,gB,nm,.03,.01,.006,.04,.085,0);nt.push(q);}
    anims.push(function(t){nb=Math.max(0,nb-.01);for(var n=0;n<4;n++){var p=((t*(.2+nb*.5)+n*.25)%1);nt[n].position.set(.3+p*.1,.9+p*.7,.16*Math.sin(n*2+t));nt[n].rotation.z=Math.sin(t*3+n)*.4;nt[n].visible=nb>0||p<.5;}});
    item('f17_notes',10.9,.7,-28.4,.55,['רמקול עתיק 🎵. תווים קטנים עולים ממנו ונעלמים בתקרה.','התווים מרחפים כמו עשן של נרות. המנגינה כבר נשכחה.','כל תו מתחיל בשקט וגומר בשקט. כמו נר.'],function(){nb=1.5;snd(660,880,.2,'triangle');snd(784,988,.2,'triangle');});
    F('notes','f2_music');}catch(e){}
  /* חדר המשחקים: קובייה ענקית שמתגלגלת */
  try{var b4=gp(9.3,0,-32.6,.5),dc=new T.Group(),dr=0,dv=0;
    dc.position.set(0,.2,0);b4.add(dc);ad(dc,gB,sm(0xf4f0e4,.4),.34,.34,.34,0,0,0);
    var pm=sm(0x22262c,.5),h=.176;
    [[0,h,0],[-.07,h,-.07],[.07,h,.07],[-.07,h,.07],[.07,h,-.07],[0,0,h],[-.07,-.07,h],[.07,.07,h],[h,0,0]].forEach(function(p){ad(dc,gS,pm,.022,.022,.022,p[0],p[1],p[2]);});
    anims.push(function(t){dv=Math.max(0,dv-.015);dc.rotation.x+=dv*.3;dc.rotation.z+=dv*.2;dc.position.y=.2+Math.abs(Math.sin(dv*6))*.05*dv;});
    item('f17_die',9.3,.2,-32.6,.5,['קובייה ענקית 🎲. יצא ארבע, ובכל זאת אין שום ניצחון.','היא מתגלגלת וחוזרת. המזל נשאר לחג.','קוביית עץ ישנה, כבר שמונה פעמים יצא אותו מספר.'],function(){dv=1;snd(200,260,.1,'square');});
    F('die','f2_games');}catch(e){}
});
