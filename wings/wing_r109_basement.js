addWing('r109_basement',function(C){
  /* ריצה 109: מרתף. שני משחקים חדשים (50/50; CASTLE.r109force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r109_'+k]=room;C.feats.push('r109:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8),gT=new T.TorusGeometry(1,.4,6,12);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r109=1;root.userData.r109root=1;scene.add(root);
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
      if(old&&!C.r109force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r109games=C.r109games||{};C.r109games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,160);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  /* ===== משחקים ===== */
  /* הכספת: "המטבע הכבד" - תשעה מטבעות, אחד כבד יותר; מאזניים, שתי שקילות לכל היותר */
  variant('b_vault','heavycoin',function(box,g){
    head(box,'⚖️ המטבע הכבד','תשעה מטבעות זהב נראים זהים, אחד מהם כבד יותר. לחצו על מטבע כדי להניח אותו בכף השמאלית, שוב לכף הימנית, ושוב כדי להחזיר. מותר לשקול רק פעמיים. אחר כך סמנו את הכבד.');
    var heavy,state,used,mode=false,over=false,res='';
    var scale=el('div','position:relative;height:74px;margin:6px auto;width:300px;direction:ltr',null,box);
    var beam=el('div','position:absolute;left:30px;top:20px;width:240px;height:8px;border-radius:4px;background:#d4a82a;transition:transform .5s;transform-origin:50% 50%',null,scale);
    el('div','position:absolute;left:143px;top:24px;width:14px;height:48px;background:#8a6a20;border-radius:3px',null,scale);
    var panL=el('div','position:absolute;left:6px;top:36px;width:100px;min-height:28px;border:2px solid #8aa0c8;border-top:none;border-radius:0 0 40px 40px;text-align:center;font-size:13px;color:#bfe3ff;line-height:26px',null,scale);
    var panR=el('div','position:absolute;left:194px;top:36px;width:100px;min-height:28px;border:2px solid #e8a42b;border-top:none;border-radius:0 0 40px 40px;text-align:center;font-size:13px;color:#ffd470;line-height:26px',null,scale);
    var info=el('div','text-align:center;font-size:15px;min-height:40px;color:#bfe3ff;margin:4px 0;line-height:1.4',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:8px;justify-content:center;margin:8px 0',null,box);
    var row=el('div','display:flex;gap:8px;justify-content:center;margin:6px 0',null,box);
    var bW=el('button',BTN+'padding:0 14px;font-size:16px','⚖️ שקלו',row),bG=el('button',BTN+'padding:0 14px;font-size:16px','☝️ סמנו את הכבד',row);
    function gen(){heavy=ri(0,8);state=[0,0,0,0,0,0,0,0,0];used=0;mode=false;res='';}
    function cnt(s){return state.filter(function(x){return x===s;}).length;}
    function draw(){grid.textContent='';
      for(var i=0;i<9;i++)(function(i){var s=state[i];
        var c=el('button',BTN+'width:64px;height:56px;font-size:20px;font-weight:bold;'+(mode?'border-color:#ff8a70;':'')+'background:'+(s===1?'#3b5a9a':s===2?'#a8721a':'rgba(255,214,90,.25)'),(s===1?'◀ ':s===2?'▶ ':'')+(i+1),grid);
        c.setAttribute('aria-label','מטבע '+(i+1));
        c.onclick=function(){if(g.dead||over)return;if(mode){guess(i);return;}state[i]=(state[i]+1)%3;res='';C.sfx('pick');blip(300+state[i]*80,0,.04);draw();};})(i);
      panL.textContent=cnt(1)?cnt(1)+' מטבעות':'';panR.textContent=cnt(2)?cnt(2)+' מטבעות':'';
      bW.disabled=used>=2||cnt(1)===0||cnt(1)!==cnt(2)||mode;bW.style.opacity=bW.disabled?.4:1;
      bG.textContent=mode?'↩ חזרה לשקילה':'☝️ סמנו את הכבד';
      info.textContent=over?'המטבע הכבד נמצא!':('שקילות שנותרו: '+(2-used)+(mode?'. לחצו על המטבע שאתם חושדים בו.':'')+(res?'\n'+res:''));info.style.whiteSpace='pre-line';}
    function tilt(d){beam.style.transform='rotate('+(d*7)+'deg)';}
    bW.onclick=function(){if(g.dead||over||bW.disabled)return;used++;var wl=0,wr=0;for(var i=0;i<9;i++){if(state[i]===1&&i===heavy)wl=1;if(state[i]===2&&i===heavy)wr=1;}
      var d=wl?1:wr?-1:0;tilt(d);res=d>0?'הכף השמאלית כבדה יותר.':d<0?'הכף הימנית כבדה יותר.':'שתי הכפות שוות.';C.sfx('pick');blip(d?260:400,d?180:0,.1);
      for(var j=0;j<9;j++)state[j]=0;draw();};
    bG.onclick=function(){if(g.dead||over)return;mode=!mode;draw();};
    function guess(i){if(i===heavy){over=true;mode=false;draw();blip(600,900,.15);g.later(function(){g.win('המטבע הכבד נמצא.');},500);}
      else{info.textContent='זה לא הכבד. המאזניים מתאפסים עם מטבעות חדשים.';blip(200,150,.15);g.later(function(){gen();tilt(0);draw();},1100);}}
    gen();draw();
    g.solve=function(){guess(heavy);};
  });
  /* המחסן: "חשבון הארגזים" - חיבור באותיות; כל אות היא ספרה אחרת */
  variant('b_storage','cratesum',function(box,g){
    head(box,'🔢 חשבון הארגזים','כל אות מסתתרת מאחורי ספרה, ואותיות שונות הן ספרות שונות. התרגיל כתוב מעל. כוונו כל אות בכפתורי + ו-, כך שהחיבור יהיה נכון. הספרה הראשונה בכל מספר איננה אפס.');
    var LET='מנרהלחסק'.split(''),letters,val,fixed,n1,n2,sol,over=false;
    var eq=el('div','direction:ltr;font-family:monospace;font-size:26px;font-weight:bold;text-align:right;width:190px;margin:8px auto 2px;color:#ffe9b0;line-height:1.3;white-space:pre',null,box);
    var dig=el('div','direction:ltr;font-family:monospace;font-size:16px;text-align:right;width:190px;margin:0 auto 8px;color:#9fb3d8;white-space:pre;min-height:20px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(2,150px);gap:6px;justify-content:center;direction:ltr',null,box);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:8px 0',null,box);
    var map,w1,w2,w3;
    function gen(){var d,u;do{n1=ri(100,899);n2=ri(10,99);}while(n1+n2>999||(function(){var s=(n1+''+n2+(n1+n2)).split('');var u={};s.forEach(function(c){u[c]=1;});var k=Object.keys(u).length;return k<5||k>7;})());
      var all=(n1+''+n2+(n1+n2)).split(''),ds=[];all.forEach(function(c){if(ds.indexOf(c)<0)ds.push(c);});
      var ls=shuf(LET.slice()).slice(0,ds.length);map={};ds.forEach(function(c,i){map[c]=ls[i];});
      w1=(n1+'').split('').map(function(c){return map[c];}).join('');w2=(n2+'').split('').map(function(c){return map[c];}).join('');w3=((n1+n2)+'').split('').map(function(c){return map[c];}).join('');
      letters=ls;sol={};ds.forEach(function(c,i){sol[ls[i]]=+c;});val={};letters.forEach(function(l){val[l]=null;});
      fixed=letters[ri(0,letters.length-1)];val[fixed]=sol[fixed];}
    function shuf(a){for(var i=a.length-1;i>0;i--){var j=ri(0,i),x=a[i];a[i]=a[j];a[j]=x;}return a;}
    function num(w){var s='';for(var i=0;i<w.length;i++){var v=val[w[i]];if(v==null)return null;s+=v;}return s;}
    function okAll(){var a=num(w1),b=num(w2),c=num(w3);if(a==null||b==null||c==null)return false;var seen={},k;for(k=0;k<letters.length;k++){var v=val[letters[k]];if(seen[v])return false;seen[v]=1;}
      if(val[w1[0]]===0||val[w2[0]]===0||val[w3[0]]===0)return false;return (+a)+(+b)===(+c);}
    function show(w){var s='';for(var i=0;i<w.length;i++){var v=val[w[i]];s+=(v==null?'?':v);}return s;}
    function pad(s,n){while(s.length<n)s=' '+s;return s;}
    function draw(){eq.textContent=pad(w1,5)+'\n'+pad('+'+w2,5)+'\n'+'-----\n'+pad(w3,5);dig.textContent=pad(show(w1),5)+' + '+show(w2)+' = '+show(w3);
      grid.textContent='';var seen={},dup={};letters.forEach(function(l){var v=val[l];if(v!=null){if(seen[v])dup[v]=1;seen[v]=1;}});
      letters.forEach(function(l){(function(l){var cell=el('div','display:flex;align-items:center;gap:4px;justify-content:center',null,grid);
        var lk=l===fixed,bad=val[l]!=null&&dup[val[l]];
        var mn=el('button',BTN+'width:44px;font-size:22px',lk?'':'−',cell),tx=el('div','width:44px;text-align:center;font-size:22px;font-weight:bold;color:'+(lk?'#7be08a':bad?'#ff8a70':'#ffd470'),l+(val[l]==null?'':'='+val[l]),cell),pl=el('button',BTN+'width:44px;font-size:22px',lk?'🔒':'+',cell);
        tx.style.width='54px';tx.style.fontSize='18px';
        if(lk){mn.style.visibility='hidden';return;}
        mn.setAttribute('aria-label','הפחתה '+l);pl.setAttribute('aria-label','הוספה '+l);
        function set(d){if(g.dead||over)return;var v=val[l];v=v==null?(d>0?0:9):(v+d+10)%10;val[l]=v;C.sfx('pick');blip(300+v*30,0,.04);draw();if(okAll())fin();}
        mn.onclick=function(){set(-1);};pl.onclick=function(){set(1);};})(l);});
      info.textContent=over?'החשבון מסתדר!':'';}
    function fin(){over=true;draw();blip(600,900,.15);g.later(function(){g.win('חשבון הארגזים מסתדר.');},500);}
    gen();draw();
    g.solve=function(){letters.forEach(function(l){val[l]=sol[l];});draw();if(okAll())fin();};
  });

  /* ===== חפצים ===== */
  /* חדר הדוודים: קדירה שחורה מבעבעת על להבות */
  try{var P1=[-1.6,22.4,0],q1=gp(P1[0],0,P1[1],P1[2]),bub=[],fl=[],l1=0,boil=0,liq=sm(0x66ff88,.3,0,0x22aa44);
    for(var li=0;li<3;li++){var lg=ad(q1,gC,sm(0x222222,.6,.5),.03,.3,.03,Math.cos(li*2.09)*.26,.15,Math.sin(li*2.09)*.26);lg.rotation.z=Math.cos(li*2.09)*.2;lg.rotation.x=-Math.sin(li*2.09)*.2;}
    ad(q1,gS,sm(0x1a1a1e,.5,.6),.36,.28,.36,0,.5,0);ad(q1,gC,sm(0x222226,.5,.6),.3,.03,.3,0,.7,0).scale.set(.3,.03,.3);
    ad(q1,gT,sm(0x222226,.5,.6),.3,.3,.3,0,.72,0).rotation.x=PI/2;
    ad(q1,gC,liq,.27,.01,.27,0,.71,0);
    for(var fi=0;fi<3;fi++)fl.push(ad(q1,gK,sm(0xff8a1f,.5,0,0xff5a00),.07,.2,.07,Math.cos(fi*2.09+.5)*.1,.13,Math.sin(fi*2.09+.5)*.1));
    for(var bi=0;bi<4;bi++)bub.push(ad(q1,gS,liq,.04,.04,.04,0,.72,0));
    anims.push(function(t){if(!near(P1[0],P1[1],9))return;var dt=Math.min(.1,t-l1);l1=t;boil=Math.max(0,boil-dt*.5);
      for(var i=0;i<3;i++){var s=.16+.08*Math.sin(t*9+i*2)+boil*.08;fl[i].scale.y=s;fl[i].scale.x=fl[i].scale.z=.06+.015*Math.sin(t*7+i);}
      for(var j=0;j<4;j++){var p=((t*(.5+boil)+j*.25)%1);bub[j].position.set(Math.sin(j*2+t)*.12,.72+p*(.15+boil*.3),Math.cos(j*3)*.12);var s2=.04*(1-p*.6)*(1+boil*.3);bub[j].scale.set(s2,s2,s2);}
      liq.emissive.setHex(boil>.3?0x44dd66:0x22aa44);});
    item('b109_cauldron',P1[0],.5,P1[1],.8,['קדירה שחורה 🧪 מבעבעת על שלוש להבות. ריח של מרק מוזר, או של שיעורי בית.','הרתיחה התגברה! בועות ירוקות קופצות מעל השפה.','מישהו השאיר בתוכה כף. אף אחד לא רוצה לדעת למה.'],function(){boil=1;blip(180,260,.1);});
    F('obj_cauldron','b_boiler');}catch(e){console.error('r109 cauldron',e);}
  /* המעבר הסודי: קסדת צולל על מעמד עם בועות */
  try{var P2=[5.9,36.0,PI/2],q2=gp(P2[0],0,P2[1],P2[2]),hb=[],l2=0,flash=0,brass=sm(0xb08a3a,.35,.8),pg=sm(0x3a7aa8,.2,.2,0x113355);
    ad(q2,gC,sm(0x4a3220,.8),.3,.5,.3,0,.25,0);ad(q2,gC,sm(0x4a3220,.8),.38,.04,.38,0,.02,0);
    ad(q2,gS,brass,.27,.25,.27,0,.75,0);ad(q2,gC,brass,.3,.05,.3,0,.55,0);
    ad(q2,gC,brass,.04,.05,.04,0,1.0,0);
    var pgs=[];for(var pi2=-1;pi2<=1;pi2++){var a=pi2*.7;var p3=ad(q2,gC,pg,.055,.03,.055,Math.sin(a)*.26,.77,Math.cos(a)*.26);p3.rotation.x=PI/2;p3.rotation.z=-a;p3.rotation.y=0;pgs.push(p3);}
    ad(q2,gT,sm(0x333333,.8),.1,.1,.1,.2,.7,-.2).rotation.y=1;
    for(var hi=0;hi<3;hi++)hb.push(ad(q2,gS,glass(0xddeeff,.5),.04,.04,.04,0,1.02,0));
    function glass(h,o){return new T.MeshStandardMaterial({color:h,roughness:.1,transparent:true,opacity:o||.3,depthWrite:false});}
    anims.push(function(t){if(!near(P2[0],P2[1],9))return;var dt=Math.min(.1,t-l2);l2=t;flash=Math.max(0,flash-dt*1.2);pg.emissive.setRGB(.07+.15*Math.sin(t*2)*.5+flash*.5,.2+flash*.6,.33+flash*.6);
      for(var i=0;i<3;i++){var p=((t*(.35+flash*.6)+i*.33)%1);hb[i].position.set(Math.sin(t*2+i)*.05,1.02+p*.45,0);var s=.03+.03*p;hb[i].scale.set(s,s,s);}});
    item('b109_helmet',P2[0],.8,P2[1],.8,['קסדת צולל 🤿 מפליזה על מעמד. מהצוהר העגול מסתכלת עין של דג.','פלטה בועות מהשסתום! מישהו עדיין נושם שם בפנים.','עשרים אלף מיל מתחת למרתף.'],function(){flash=1;blip(520,380,.1);});
    F('obj_helmet','b_secret');}catch(e){console.error('r109 helmet',e);}
  /* חדר הכביסה: טווס צעצוע שפורש זנב */
  try{var P3=[-8.2,37.1,PI],q3=gp(P3[0],0,P3[1],P3[2]),tail=new T.Group(),fe=[],l3=0,op=.2,want=.2,teal=sm(0x1d8f8a,.5,.1),tt=0;
    ad(q3,gB,sm(0x5a3a22,.8),.4,.05,.3,0,.025,0);
    ad(q3,gS,teal,.16,.13,.22,0,.3,0);ad(q3,gC,teal,.03,.14,.03,0,.45,.14).rotation.x=-.3;ad(q3,gS,sm(0x2aa8a0,.5),.05,.05,.06,0,.58,.17);
    ad(q3,gK,sm(0xe8a42b,.5),.015,.05,.015,0,.57,.23).rotation.x=PI/2;
    for(var ci=-1;ci<=1;ci+=2)ad(q3,gC,sm(0x886633,.8),.012,.14,.012,ci*.05,.12,0);
    tail.position.set(0,.3,-.15);q3.add(tail);
    var fm=sm(0x2a9a6a,.6),em=sm(0xd4a82a,.3,.3,0x553300);
    for(var ti=0;ti<7;ti++){var fg=new T.Group();tail.add(fg);ad(fg,gB,fm,.05,.4,.01,0,.22,0);ad(fg,gS,em,.035,.035,.012,0,.44,.005);fe.push(fg);}
    function setT(p){for(var i=0;i<7;i++){fe[i].rotation.z=(i-3)*.33*p;fe[i].rotation.x=-.15-(1-p)*.2;}tail.scale.setScalar(.5+p*.5);}setT(.2);
    anims.push(function(t){if(!near(P3[0],P3[1],9))return;var dt=Math.min(.1,t-l3);l3=t;tt=Math.max(0,tt-dt);
      var target=tt>0?1:.2+.08*Math.sin(t*.6);op+=(target-op)*Math.min(1,dt*3);setT(op);tail.rotation.y=tt>0?.15*Math.sin(t*14):0;});
    item('b109_peacock',P3[0],.35,P3[1],.8,['טווס צעצוע 🦚 מעץ ומבד, זנבו מקופל. העיניים בנוצות עוקבות אחריכם.','הזנב נפרש! שבע עיניות זהובות, ושום דבר לא נראה בטעות.','הוא נראה מרוצה מעצמו, ובצדק.'],function(){tt=3;blip(500,720,.1);});
    F('obj_peacock','b_laundry');}catch(e){console.error('r109 peacock',e);}
  /* היקב: קטפולטה זעירה שיוצאת מסופגניה */
  try{var P4=[-7.2,22.4,0],q4=gp(P4[0],0,P4[1],P4[2]),arm=new T.Group(),don=ad(q4,gT,sm(0xc8782a,.7),.07,.07,.07,0,.4,.1),l4=0,ph4=0,fly=0,wd=sm(0x7a5230,.85);
    don.rotation.x=PI/2;
    ad(q4,gB,wd,.5,.05,.7,0,.025,0);ad(q4,gB,wd,.05,.4,.05,-.2,.22,0);ad(q4,gB,wd,.05,.4,.05,.2,.22,0);
    arm.position.set(0,.4,0);q4.add(arm);ad(arm,gB,wd,.04,.04,.6,0,0,-.2);ad(arm,gC,wd,.07,.025,.07,0,.03,.12);ad(arm,gB,sm(0x444444,.6,.6),.06,.1,.06,0,0,-.5);
    var ARM0=-.5;arm.rotation.x=ARM0;
    function put(x,y,z){don.position.set(x,y,z);}put(0,.46,.1);
    anims.push(function(t){if(!near(P4[0],P4[1],9))return;var dt=Math.min(.1,t-l4);l4=t;
      if(ph4===0){arm.rotation.x=ARM0+.04*Math.sin(t*1.2);return;}
      fly+=dt;
      if(ph4===1){var k=Math.min(1,fly/.18);arm.rotation.x=ARM0+k*1.3;put(0,.46+k*.1,.1+k*.2);if(k>=1){ph4=2;fly=0;}}
      else if(ph4===2){var u=Math.min(1,fly/1.1);put(0,.5+Math.sin(u*PI)*.9-.1*u,.3+u*2.2);don.rotation.z=u*9;if(u>=1){ph4=3;fly=0;}}
      else if(ph4===3){if(fly>2.2){ph4=4;fly=0;put(0,.46,.1);don.rotation.z=0;}}
      else if(ph4===4){var k2=Math.min(1,fly/.8);arm.rotation.x=ARM0+1.3*(1-k2);if(k2>=1){ph4=0;}}});
    item('b109_catapult',P4[0],.4,P4[1],.8,['קטפולטה זעירה 🏹 מעץ, טעונה בסופגנייה אחת. המטרה: קיר רחוק.','שוגרה! הסופגנייה עפה בקשת, התגלגלה, ונחתה בלי שריטה.','הטווח מרשים. הדיוק פחות. אבל ליעל זה לא הפריע.'],function(){if(ph4===0){ph4=1;fly=0;blip(300,520,.08);}});
    F('obj_catapult','b_cellar');}catch(e){console.error('r109 catapult',e);}
  }catch(e){console.error('r109_basement',e);}
});
