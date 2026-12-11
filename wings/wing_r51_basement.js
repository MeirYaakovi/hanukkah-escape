addWing('r51_basement',function(C){
  /* ריצה 51: מרתף. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים; CASTLE.r51force=true כופה) וארבעה חפצים. */
  try{
  var FBX=6.1,FBZ=24.2;
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r51_basement '+k,e);}catch(x){}}
  function F(k,room){C.feat['basement_r51_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r51:basement:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gO=new T.OctahedronGeometry(1,0),gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r51=1;scene.add(g);return g;}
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
      if(old&&!old.isR14&&!C.r51force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];(C.r51games=C.r51games||{})[id]=nf;if(c!==nf){old=c&&!c.isR14?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* הכביסה: "מגדל הכביסה" - ערימת סדינים, כל שכבה חייבת לנחות על הקודמת */
  try{variant('b_laundry','sheettower',function(box,g){
    head(box,'🧺 מגדל הכביסה','סדין נע ימינה ושמאלה. לחצו "הפילו" כדי להניח אותו על השכבה שמתחתיו. החלק שחורג נחתך. בנו מגדל של 5 שכבות.');
    var W=260,H=5,tier=0,w=120,prevL=70,x=0,dir=1,i,cells=[],iv;
    var info=el('div','text-align:center;font-size:15px;color:#ffd9a0;margin:4px 0;min-height:22px',null,box);
    var area=el('div','position:relative;width:'+W+'px;height:'+(H*28+34)+'px;margin:6px auto;border-bottom:3px solid #7a6a4a;direction:ltr;overflow:hidden',null,box);
    var mv=el('div','position:absolute;height:24px;border-radius:5px;background:#e8d8f8;box-shadow:0 0 6px rgba(255,255,255,.5)',null,area);
    var cl=['#d04a4a','#4a7ad0','#f0d050','#50b060','#c070d0'];
    function place(){mv.style.width=w+'px';mv.style.left=x+'px';mv.style.bottom=(tier*28+2)+'px';}
    function drop(){if(g.dead)return;var L=x,R=x+w,nl=tier?Math.max(L,prevL):L,nr=tier?Math.min(R,prevL+prevW):R;
      if(tier&&Math.abs(L-prevL)<7){nl=prevL;nr=prevL+prevW;}
      if(nr-nl<14){C.sfx('bad');info.textContent='הסדין נפל. מתחילים מחדש.';reset();return;}
      var c=el('div','position:absolute;height:24px;border-radius:5px;background:'+cl[tier%5],null,area);c.style.left=nl+'px';c.style.width=(nr-nl)+'px';c.style.bottom=(tier*28+2)+'px';cells.push(c);
      prevL=nl;prevW=nr-nl;w=prevW;tier++;C.sfx('pick');blip(300+tier*60,0,.07);
      if(tier>=H){clearInterval(iv);mv.style.display='none';info.textContent='המגדל עומד!';g.later(function(){g.win('המגדל עומד. הסדינים יבשים וערוכים.');},400);return;}
      info.textContent='שכבה '+(tier+1)+' מתוך '+H;x=0;dir=1;place();}
    var prevW=120;
    function reset(){cells.forEach(function(c){c.remove();});cells=[];tier=0;w=120;prevW=120;prevL=70;x=0;dir=1;place();}
    iv=setInterval(function(){if(g.dead){clearInterval(iv);return;}x+=dir*(3.2+tier*.5);if(x>W-w){x=W-w;dir=-1;}if(x<0){x=0;dir=1;}place();},30);
    var b=el('button',BTN+'display:block;margin:8px auto;width:160px;font-size:20px','הפילו',box);b.onclick=drop;
    info.textContent='שכבה 1 מתוך '+H;place();
    g.solve=function(){clearInterval(iv);mv.style.display='none';g.win('המגדל עומד. הסדינים יבשים וערוכים.');};
  });}catch(e){ERR('sheettower',e);}
  /* המעבר הסודי: "חשבון הקטקומבות" - בוחרים פעולות בין ארבעה מספרים */
  try{variant('b_secret','opchain',function(box,g){
    head(box,'🧮 חשבון הקטקומבות','בין כל שני מספרים בחרו פעולה: ➕ ➖ או ✖️. מחשבים משמאל לימין, צעד אחר צעד, ללא סדר פעולות מיוחד. הגיעו בדיוק למספר היעד.');
    var ops=['+','-','*'],sym={'+':'➕','-':'➖','*':'✖️'},n=[],pr=[],t,i,tries=0;
    function ev(o){var v=n[0];for(var k=0;k<3;k++){var q=n[k+1];v=o[k]==='+'?v+q:o[k]==='-'?v-q:v*q;}return v;}
    do{n=[];pr=[];for(i=0;i<4;i++)n.push(2+Math.floor(Math.random()*8));for(i=0;i<3;i++)pr.push(ops[Math.floor(Math.random()*3)]);t=ev(pr);tries++;}while((t<5||t>90||(pr[0]===pr[1]&&pr[1]===pr[2]))&&tries<200);
    var cur=['','',''],row=el('div','display:flex;justify-content:center;align-items:center;gap:4px;margin:12px 0;direction:ltr;font-size:22px',null,box),ob=[];
    var msg=el('div','text-align:center;font-size:16px;color:#ffd9a0;margin:6px;min-height:22px',null,box);
    function chk(){if(cur.some(function(c){return !c;})){msg.textContent='יעד: '+t;return;}
      var v=ev(cur);if(v===t){msg.textContent='יעד '+t+' הושג!';C.sfx('ok');g.later(function(){g.win('החשבון מסתדר. הקיר נפתח.');},400);}else{msg.textContent='קיבלתם '+v+', היעד '+t+'.';C.sfx('bad');}}
    for(i=0;i<4;i++){el('span','min-width:22px;text-align:center;font-weight:bold',String(n[i]),row);
      if(i<3)(function(k){var b=el('button',BTN+'width:44px;min-width:44px;font-size:22px','؟',row);ob.push(b);b.onclick=function(){if(g.dead)return;var j=ops.indexOf(cur[k]);cur[k]=ops[(j+1)%3];b.textContent=sym[cur[k]];C.sfx('pick');chk();};})(i);}
    el('span','font-weight:bold;white-space:nowrap',' = '+t,row);msg.textContent='יעד: '+t;
    g.solve=function(){for(var k=0;k<3;k++){cur[k]=pr[k];ob[k].textContent=sym[pr[k]];}chk();};
  });}catch(e){ERR('opchain',e);}

  /* ===== חפצים ===== */
  var OCT=gO;
  /* המעבר הסודי: קריסטל כחול צף ומפעם */
  try{var a1=gp(12.6,0,31.4,0),cr=new T.Group(),cm=sm(0x4aa8ff,.15,.2,0x1a5aa0);
    ad(a1,gC,sm(0x4a4a50,.8),.2,.5,.2,0,.25,0);ad(a1,gC,sm(0x6a6a72,.6,.4),.27,.04,.27,0,.52,0);
    cr.position.set(0,.85,0);a1.add(cr);ad(cr,OCT,cm,.13,.2,.13,0,0,0);
    a1.userData.r51=1;
    anims.push(function(t){if(!inRoom('b_secret'))return;cr.rotation.y=t*1.1;cr.position.y=.85+Math.sin(t*1.6)*.05;var s=1+Math.sin(t*3)*.07;cr.scale.set(s,s,s);});
    item('b51_crystal',12.6,.85,31.4,.7,['קריסטל כחול צף מעל מעמד 💎. הוא מפעם כמו לב קטן.','אין חוט ואין מגנט. אולי זה קסם, אולי רק תקציב גדול.','הקריסטל מעמעם כשמתקרבים. כנראה ביישן.']);
    F('obj_crystal','b_secret');}catch(e){ERR('crystal',e);}
  /* הכספת: מפתח מברק מקיש עם נורית */
  try{var a2=gp(-4.15,0,36.0,PI/2),lp,key;
    ad(a2,gB,sm(0x5a3a1a,.8),.5,.5,.35,0,.25,0);ad(a2,gB,sm(0x2a2a2e,.6,.4),.3,.03,.2,0,.52,0);
    key=new T.Group();key.position.set(-.08,.57,0);a2.add(key);ad(key,gB,sm(0xc09a30,.3,.8),.2,.015,.03,.1,0,0);ad(key,gS,sm(0x2a1a0a,.7),.03,.03,.03,.2,.03,0);
    lp=ad(a2,gS,new T.MeshBasicMaterial({color:0x553300}),.04,.04,.04,.12,.6,0);
    a2.userData.r51=1;var on=new T.MeshBasicMaterial({color:0xffcc40}),off=lp.material;
    anims.push(function(t){if(!inRoom('b_vault'))return;var ph=(t*1.3)%3,d=ph<.3||(ph>.6&&ph<.7)||(ph>1.0&&ph<1.3);key.rotation.z=d?-.12:0;lp.material=d?on:off;});
    item('b51_telegraph',-4.15,.7,36.0,.7,['מפתח מברק מקיש 📡. הנורית מהבהבת בקצב משונה.','הוא שולח הודעה לאף אחד. הכספת מקשיבה בכל זאת.','טיק טיק טק. לא קוד אמיתי, רק אווירה.']);
    F('obj_telegraph','b_vault');}catch(e){ERR('telegraph',e);}
  /* חדר הדוודים: נחש נחושת על צינור, ראשו מתנדנד */
  try{var a3=gp(-3.9,0,22.6,0),hd,i4;
    ad(a3,gC,sm(0x6a4a30,.5,.7),.05,1.2,.05,0,.6,0);ad(a3,gB,sm(0x3a3d42,.6,.5),.28,.04,.28,0,.02,0);
    for(i4=0;i4<5;i4++)ad(a3,gS,sm(0xb87333,.4,.7),.07,.045,.07,Math.sin(i4*1.3)*.06,.2+i4*.14,Math.cos(i4*1.3)*.06);
    hd=new T.Group();hd.position.set(.06,1.0,.04);a3.add(hd);ad(hd,gS,sm(0xb87333,.4,.7),.08,.05,.06,0,0,0);ad(hd,gS,sm(0xff2020,.5,0,0x801010),.015,.015,.015,.05,.02,.04);
    a3.userData.r51=1;
    anims.push(function(t){if(!inRoom('b_boiler'))return;hd.rotation.y=Math.sin(t*1.4)*.7;hd.position.y=1.0+Math.sin(t*2.1)*.03;});
    item('b51_snake',-3.9,.7,22.6,.6,['נחש נחושת מלופף סביב הצינור 🐍. הוא מתנדנד כמו חצוצרן.','הוא רק פסל. אל תגידו לו.','הלשון האדומה נעלמת רגע, ושוב מופיעה.']);
    F('obj_snake','b_boiler');}catch(e){ERR('snake',e);}
  /* המחסן: ספינת צעצוע מתנדנדת על ארגז */
  try{var a4=gp(11.2,0,26.2,-PI/2),sh;
    ad(a4,gB,sm(0x6a4a2a,.9),.5,.35,.35,0,.18,0);
    sh=new T.Group();sh.position.set(0,.4,0);a4.add(sh);
    ad(sh,gB,sm(0x8a3a2a,.8),.34,.07,.12,0,.04,0);ad(sh,gC,sm(0x5a3a1a,.9),.012,.3,.012,0,.22,0);
    ad(sh,gB,sm(0xf4ecd8,.9),.14,.2,.008,.05,.24,0);ad(sh,gB,sm(0xe0c040,.9),.08,.12,.008,-.07,.2,0);
    a4.userData.r51=1;
    anims.push(function(t){if(!inRoom('b_storage'))return;sh.rotation.z=Math.sin(t*1.2)*.12;sh.position.y=.4+Math.sin(t*1.2+1)*.015;});
    item('b51_ship',11.2,.55,26.2,.6,['ספינת צעצוע מתנדנדת על ארגז ⛵. הים הוא עץ אלון.','המפרש לבן והקפטן נעלם. כנראה ירד לחוף.','היא מתנדנדת גם בלי רוח. חלומות ימיים.']);
    F('obj_ship','b_storage');}catch(e){ERR('ship',e);}
  }catch(e){console.error('r51_basement',e);}
});
