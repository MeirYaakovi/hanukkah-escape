addWing('r46_floor2',function(C){
  /* ריצה 42: קומה שנייה. שני משחקים וארבעה חפצים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r46_floor2 '+k,e);}catch(x){}}
  function F(k,room){C.feat['floor2_r46_'+k]=room;C.feats=C.feats||[];C.feats.push('r46:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.userData.r46=1;o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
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
      if(old&&!C.r46force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR46=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r46games=C.r46games||{})[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* גלריית האבות: מגדלי הנוי עם שלושה דיסקיות נר */
  try{variant('f2_hall','hanoi',function(box,g){
    head(box,'🕯️ מגדל הנרות','העבירו את שלוש הטבעות מהמוט השמאלי למוט הימני. מזיזים רק טבעת אחת בכל פעם, ואסור להניח גדולה על קטנה. הקישו על מוט כדי להרים ועל מוט אחר כדי להניח.');
    var pegs=[[3,2,1],[],[]],sel=-1,moves=0,cols=['#e9a21b','#27c','#c33'];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff',null,box);
    var row=el('div','display:flex;gap:10px;justify-content:center;margin:8px 0;direction:ltr',null,box),bs=[];
    for(var p=0;p<3;p++)(function(p){var b=el('button',BTN+'width:92px;height:150px;display:flex;flex-direction:column-reverse;align-items:center;padding:6px 0;gap:3px;',null,row);bs.push(b);
      b.onclick=function(){if(g.dead)return;tap(p);};})(p);
    function paint(){bs.forEach(function(b,p){b.textContent='';b.style.outline=p===sel?'3px solid #fff':'none';
      pegs[p].forEach(function(d){el('div','height:20px;border-radius:8px;background:'+cols[d-1]+';width:'+(22+d*20)+'px',null,b);});});
      info.textContent='מהלכים: '+moves+(sel>=0?' · נבחר מוט':'');}
    function tap(p){if(sel<0){if(!pegs[p].length){C.sfx('bad');return;}sel=p;C.sfx('pick');paint();return;}
      if(p===sel){sel=-1;paint();return;}
      var d=pegs[sel][pegs[sel].length-1],top=pegs[p][pegs[p].length-1];
      if(top&&top<d){C.sfx('bad');sel=-1;paint();return;}
      pegs[sel].pop();pegs[p].push(d);sel=-1;moves++;C.sfx('pick');snd(300+d*80,0,.07);paint();
      if(pegs[0].length===0&&pegs[1].length===0){C.sfx('ok');g.fin(function(){g.win('המגדל עבר. הארגז נפתח.');},300);}}
    paint();
    g.solve=function(){g.fast=true;function mv(n,a,b,c){if(!n)return;mv(n-1,a,c,b);tap(a);tap(b);mv(n-1,c,b,a);}
      pegs=[[3,2,1],[],[]];sel=-1;mv(3,0,2,1);};
  });}catch(e){ERR('hanoi',e);}
  /* הספרייה: חציית נהר. שועל, אווז וחיטה */
  try{variant('f2_lib','ferry',function(box,g){
    head(box,'⛵ חציית הנהר','העבירו את השועל, האווז ושק החיטה לגדה השנייה. הסירה לוקחת רק אחד. אם נשארים לבד: השועל אוכל את האווז והאווז אוכל את החיטה.');
    var names=['🦊 שועל','🪿 אווז','🌾 חיטה'],side=[0,0,0],boat=0,moves=0;
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff',null,box);
    var row=el('div','display:flex;gap:8px;justify-content:center;margin:8px 0;direction:rtl;flex-wrap:wrap',null,box),bs=[];
    names.forEach(function(n,i){var b=el('button',BTN+'width:96px;height:64px;font-size:15px',null,row);bs.push(b);b.onclick=function(){if(g.dead)return;cross(i);};});
    var sb=el('button',BTN+'width:200px;margin:4px auto;display:block;font-size:15px',null,box);sb.onclick=function(){if(g.dead)return;cross(-1);};
    function bad(){return(side[0]===side[1]&&side[0]!==boat)||(side[1]===side[2]&&side[1]!==boat);}
    function paint(){bs.forEach(function(b,i){b.textContent=names[i]+(side[i]?' (גדה ב)':' (גדה א)');b.style.opacity=side[i]===boat?1:.55;});
      sb.textContent='⛵ שוט לבד · הסירה בגדה '+(boat?'ב':'א');info.textContent='מהלכים: '+moves;}
    function cross(i){if(i>=0&&side[i]!==boat){C.sfx('bad');return;}
      if(i>=0)side[i]=1-boat;boat=1-boat;moves++;C.sfx('pick');snd(260+moves*15,0,.08);
      if(bad()){C.sfx('bad');info.textContent='מישהו נאכל! מתחילים מחדש.';side=[0,0,0];boat=0;moves=0;g.later(paint,900);paint();info.textContent='מישהו נאכל! מתחילים מחדש.';return;}
      paint();if(side.every(function(s){return s===1;})){C.sfx('ok');g.fin(function(){g.win('כולם חצו בשלום. הארגז נפתח.');},300);}}
    paint();
    g.solve=function(){g.fast=true;side=[0,0,0];boat=0;[1,-1,0,1,2,-1,1].forEach(cross);};
  });}catch(e){ERR('ferry',e);}

  /* ===== חפצים ===== */

  /* חדר המשחקים: אוגר רץ בגלגל על מעמד */
  try{var o1=gp(9.6,0,-33.5,0),hw=new T.Group(),hm=new T.Group(),hb=0;
    var hwd=sm(0x7a5a38,.8),hmt=sm(0xb9bec4,.35,.7);ad(o1,gB,hwd,.5,.04,.3,0,.5,0);ad(o1,gB,hwd,.04,.5,.04,-.2,.25,-.1);ad(o1,gB,hwd,.04,.5,.04,.2,.25,-.1);ad(o1,gB,hwd,.04,.5,.04,-.2,.25,.1);ad(o1,gB,hwd,.04,.5,.04,.2,.25,.1);
    hw.position.set(0,.8,0);o1.add(hw);for(var q=0;q<8;q++){var a=q*PI/4,sp=ad(hw,gB,hmt,.022,.28,.022,Math.cos(a)*.14,Math.sin(a)*.14,0);sp.rotation.z=a+PI/2;ad(hw,gB,hmt,.025,.025,.2,Math.cos(a)*.28,Math.sin(a)*.28,0);}
    ad(hw,gC,hmt,.01,.01,.01,0,0,0);hw.rotation.y=0;
    hm.position.set(0,.65,0);o1.add(hm);var hf=sm(0xd9a860,.9);ad(hm,gS,hf,.06,.04,.04,0,.04,0);ad(hm,gS,sm(0xffffff,.9),.03,.025,.03,.04,.03,0);ad(hm,gS,sm(0x111111,.5),.006,.006,.006,.08,.05,.01);
    anims.push(function(t){hb=Math.max(0,hb-.01);var sp=1.6+hb*4;hw.rotation.z=-t*sp;hm.position.y=.65+Math.abs(Math.sin(t*sp*2))*.015;});
    item('f46_hamster',9.6,.8,-33.5,.45,['אוגר 🐹 רץ בגלגל. הוא רץ כבר שעה ולא הגיע לשום מקום.','הוא האיץ! כנראה ראה סופגנייה.','אוגר חרוץ. אפילו בחנוכה לא נח.'],function(){hb=3;snd(900,1100,.05,'square');});
    F('hamster','f2_games');}catch(e){ERR('hamster',e);}
  /* חדר הילדים: דינוזאור צעצוע מנענע ראש */
  try{var o2=gp(8.1,0,-19.7,PI/2),dh=new T.Group(),dn=0;
    var dg=sm(0x4aa860,.6),dd=sm(0x2f7a42,.7);ad(o2,gS,dg,.28,.17,.14,0,.28,0);ad(o2,gB,dg,.07,.15,.08,-.1,.1,.06);ad(o2,gB,dg,.07,.15,.08,-.1,.1,-.06);ad(o2,gB,dg,.07,.15,.08,.1,.1,.06);ad(o2,gB,dg,.07,.15,.08,.1,.1,-.06);
    var tl=ad(o2,gB,dg,.25,.05,.05,-.34,.32,0);tl.rotation.z=.25;
    for(var k=0;k<4;k++)ad(o2,gB,dd,.04,.06,.025,-.1+k*.08,.45-k*.01,0).rotation.z=.2;
    dh.position.set(.22,.38,0);o2.add(dh);ad(dh,gB,dg,.04,.13,.05,.03,.1,0);ad(dh,gS,dg,.1,.07,.065,.09,.2,0);ad(dh,gS,sm(0xffffff,.4),.015,.015,.015,.12,.23,.04);ad(dh,gS,sm(0xffffff,.4),.015,.015,.015,.12,.23,-.04);
    anims.push(function(t){dn=Math.max(0,dn-.01);dh.rotation.z=Math.sin(t*(1.5+dn*5))*(.15+dn*.2);});
    item('f46_dino',8.1,.4,-19.7,.4,['דינוזאור צעצוע 🦖 מנענע ראש. הוא צמחוני, הוא אומר.','רוואר! זה היה רווארון קטן.','הוא מחכה לילד שיתן לו סופגנייה.'],function(){dn=3;snd(130,100,.2,'sawtooth');});
    F('dino','f2_nurs');}catch(e){ERR('dino',e);}
  /* חדר השינה: ספינת מפרשים תלויה מהתקרה מתנדנדת */
  try{var o3=gp(-9.0,0,-17.4,0),sh=new T.Group(),sb=0;
    var shw=sm(0x6a4020,.7),sai=sm(0xf3ead2,.9),thd=sm(0xdddddd,.9);
    ad(o3,gB,thd,.005,.9,.005,-.2,2.75,0);ad(o3,gB,thd,.005,.9,.005,.2,2.75,0);
    sh.position.set(0,2.2,0);o3.add(sh);ad(sh,gB,shw,.5,.09,.14,0,0,0);ad(sh,gB,shw,.12,.09,.12,.3,.03,0);ad(sh,gB,shw,.08,.1,.1,-.28,.05,0);
    ad(sh,gB,shw,.012,.38,.012,-.05,.24,0);ad(sh,gB,shw,.012,.3,.012,.12,.2,0);
    ad(sh,gB,sai,.01,.26,.22,-.05,.26,0);ad(sh,gB,sai,.01,.2,.17,.12,.22,0);ad(sh,gB,sm(0xc33,.8),.01,.05,.08,-.05,.46,.04);
    anims.push(function(t){sb=Math.max(0,sb-.01);sh.rotation.z=Math.sin(t*1.1)*(.07+sb*.15);sh.rotation.x=Math.sin(t*.8)*.05;});
    item('f46_ship',-9.0,2.2,-17.4,.5,['ספינת מפרשים ⛵ תלויה מהתקרה ומתנדנדת בגלי האוויר.','היא יוצאת למסע. יעד: חדר הרחצה.','קפטן קטן היה צריך לשבת שם.'],function(){sb=3;snd(220,330,.15,'sine');});
    F('ship','f2_master');}catch(e){ERR('ship',e);}
  /* הספרייה: כדור אסטרונומי תלוי עם טבעות מסתובבות */
  try{var o4=gp(5.4,0,-23.0,0),ar=new T.Group(),ab=0;
    var gd=sm(0xc9a24a,.3,.8),gT=new T.TorusGeometry(1,.035,5,18);
    ad(o4,gB,sm(0xdddddd,.9),.005,.9,.005,0,2.85,0);ar.position.set(0,2.3,0);o4.add(ar);
    ad(ar,gS,sm(0x3a7ab8,.4),.07,.07,.07,0,0,0);var r1=ad(ar,gT,gd,.26,.26,.26,0,0,0),r2=ad(ar,gT,gd,.2,.2,.2,0,0,0),r3=ad(ar,gT,gd,.14,.14,.14,0,0,0);
    r2.rotation.x=PI/2;r3.rotation.y=PI/2;ad(ar,gS,gd,.03,.03,.03,.26,0,0);
    anims.push(function(t){ab=Math.max(0,ab-.01);var k=.4+ab*2;r1.rotation.y=t*k;r2.rotation.z=t*k*1.3;r3.rotation.x=t*k*.8;ar.position.y=2.3+Math.sin(t*.9)*.02;});
    item('f46_armillary',5.4,2.3,-23.0,.5,['כדור אסטרונומי 🔭 תלוי מהתקרה. טבעות הזהב מסמנות את מסלולי הכוכבים.','הטבעות הסתובבו מהר. הכוכבים מתבלבלים כשנוגעים בהם.','מי שמבין בו יודע להגיד מתי יהיה הנר השמיני.'],function(){ab=3;snd(660,880,.2,'sine');});
    F('armillary','f2_lib');}catch(e){ERR('armillary',e);}
});
